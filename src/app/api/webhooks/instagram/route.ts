import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { sendDirectMessage, replyToComment } from "@/lib/instagram";

const prisma = new PrismaClient();

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url);
    const mode = searchParams.get("hub.mode");
    const token = searchParams.get("hub.verify_token");
    const challenge = searchParams.get("hub.challenge");

    // Must match the verification token in Meta App Dashboard
    const VERIFY_TOKEN = process.env.INSTAGRAM_WEBHOOK_VERIFY_TOKEN;

    if (mode === "subscribe" && token === VERIFY_TOKEN) {
        return new NextResponse(challenge, { status: 200 });
    } else {
        return new NextResponse("Forbidden", { status: 403 });
    }
}

export async function POST(req: Request) {
    try {
        const body = await req.json();

        // Ensure this is an Instagram event via Page webhook
        if (body.object === "instagram") {
            for (const entry of body.entry) {
                // Determine the Instagram Account ID where the event happened
                // Based on webhooks it's usually `entry.id` which is the instagram account ID
                const instagramId = entry.id;

                // Fetch the IG Account from our DB to get its Access Token and ensure it exists
                const igAccount = await prisma.instagramAccount.findUnique({
                    where: { instagramId }
                });

                if (!igAccount) continue;

                for (const change of entry.changes) {
                    if (change.field === "comments") {
                        const payload = change.value;

                        // Ignore comments written by the page itself
                        if (payload.from.id === instagramId) continue;

                        const commentId = payload.id;
                        const commenterId = payload.from.id;
                        const commentText = payload.text?.toLowerCase() || '';
                        const postId = payload.media.id; // Media ID this comment belongs to

                        // Find matching automations
                        const automations = await prisma.automation.findMany({
                            where: {
                                instagramAccountId: igAccount.id,
                                isActive: true,
                                OR: [
                                    { triggerType: "ANY_COMMENT" },
                                    { triggerType: "SPECIFIC_KEYWORD", postId }
                                ]
                            }
                        });

                        for (const auto of automations) {
                            // Check if already processed (deduplication)
                            const existingLog = await prisma.automationLog.findFirst({
                                where: {
                                    automationId: auto.id,
                                    triggeredBy: commenterId // Same user 
                                }
                            });

                            if (existingLog) continue;

                            // Check keyword logic
                            let isMatch = false;
                            if (auto.triggerType === "ANY_COMMENT") {
                                isMatch = true;
                            } else if (auto.keywords) {
                                const keywords = auto.keywords.split(',').map((k: string) => k.trim().toLowerCase());
                                isMatch = keywords.some((k: string) => commentText.includes(k));
                            }

                            if (isMatch) {
                                // 1. Send DM
                                await sendDirectMessage(igAccount.accessToken, commenterId, auto.dmMessage);

                                // 2. Reply to Comment if enabled
                                let commentReplied = false;
                                if (auto.commentReplies && auto.commentReplies.length > 0) {
                                    const randomReply = auto.commentReplies[Math.floor(Math.random() * auto.commentReplies.length)];
                                    await replyToComment(igAccount.accessToken, commentId, randomReply);
                                    commentReplied = true;
                                }

                                // 3. Log it
                                await prisma.automationLog.create({
                                    data: {
                                        automationId: auto.id,
                                        triggeredBy: commenterId,
                                        dmSent: true,
                                        commentReplied
                                    }
                                });

                                // 4. Update counts
                                await prisma.automation.update({
                                    where: { id: auto.id },
                                    data: {
                                        totalRuns: { increment: 1 },
                                        totalDmsSent: { increment: 1 }
                                    }
                                });
                            }
                        }
                    }
                }
            }
        }

        return new NextResponse("EVENT_RECEIVED", { status: 200 });
    } catch (error) {
        console.error("Error processing webhook:", error);
        return new NextResponse("Internal Server Error", { status: 500 });
    }
}

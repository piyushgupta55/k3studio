"use server";

import { PrismaClient } from "@prisma/client";
import { revalidatePath } from "next/cache";

const prisma = new PrismaClient();

export async function createAutomation(data: { name?: string; triggerType: string; postId?: string | null; postUrl?: string | null; keywords?: string[]; dmMessage: string; commentReplies?: string[] }) {
    const user = await prisma.user.findFirst();
    const account = await prisma.instagramAccount.findFirst({
        where: { userId: user?.id }
    });

    if (!account || !user) throw new Error("Please connect your Instagram account first.");

    const automation = await prisma.automation.create({
        data: {
            userId: user.id,
            instagramAccountId: account.id,
            name: data.name || "New Automation",
            triggerType: data.triggerType,
            postId: data.postId || null,
            postUrl: data.postUrl || null,
            keywords: data.keywords?.join(",") || null,
            dmMessage: data.dmMessage,
            commentReplies: data.commentReplies || [],
            isActive: true,
        }
    });

    revalidatePath("/dashboard/autodm");
    return automation;
}

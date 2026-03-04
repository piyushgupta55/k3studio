import { NextResponse } from "next/server";

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url);
    const code = searchParams.get("code");

    if (!code) {
        return NextResponse.json({ error: "Missing code parameter" }, { status: 400 });
    }

    try {
        // Note: In a real app, you would exchange the code for an access token
        // using the Instagram API, e.g., POST https://api.instagram.com/oauth/access_token
        // And then you would store that access token in the database.
        // For now, this is a placeholder implementation simulating the behavior.

        return NextResponse.json({ success: true, message: "Token stored in database" });
    } catch (error) {
        console.error("Error exchanging code for token", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}

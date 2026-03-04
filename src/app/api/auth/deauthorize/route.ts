import { NextResponse } from "next/server";

export async function POST() {
    // Handles Facebook deauthorize callback
    // Parse incoming signed_request if needed
    return new NextResponse("OK", { status: 200 });
}

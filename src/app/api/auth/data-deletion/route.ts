import { NextResponse } from "next/server";

export async function POST() {
    // Handles data deletion requests from Meta
    // In a real application, interpret the signed request, delete user data
    // and give a confirmation code.

    return NextResponse.json({
        url: "https://k3studio.com/privacy",
        confirmation_code: "12345",
    });
}

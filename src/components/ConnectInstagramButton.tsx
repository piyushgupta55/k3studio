"use client";

import { signIn } from "next-auth/react";

export default function ConnectInstagramButton() {
    return (
        <button
            onClick={() => signIn("facebook", { callbackUrl: "/dashboard" })}
            className="bg-black text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-gray-800 transition-colors"
        >
            Connect Instagram
        </button>
    );
}

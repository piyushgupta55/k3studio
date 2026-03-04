"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createAutomation } from "../actions";

export default function CreateAutoDMPage() {
    const router = useRouter();
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);

    // Form State
    const [selectedPostId, setSelectedPostId] = useState<string | null>(null);
    const [triggerType, setTriggerType] = useState<"SPECIFIC_KEYWORD" | "ANY_COMMENT">("SPECIFIC_KEYWORD");
    const [keywords, setKeywords] = useState<string[]>([]);
    const [newKeyword, setNewKeyword] = useState("");
    const [autoReplyEnabled, setAutoReplyEnabled] = useState(false);
    const [commentReplies, setCommentReplies] = useState<string[]>([""]);
    const [dmMessage, setDmMessage] = useState("");

    const handleNext = () => setStep((s) => Math.min(s + 1, 3));
    const handleBack = () => setStep((s) => Math.max(s - 1, 1));

    const addKeyword = () => {
        if (newKeyword.trim().length >= 2 && !keywords.includes(newKeyword.trim())) {
            setKeywords([...keywords, newKeyword.trim()]);
            setNewKeyword("");
        }
    };

    const removeKeyword = (kw: string) => setKeywords(keywords.filter((k) => k !== kw));

    const handleSave = async () => {
        setLoading(true);
        try {
            await createAutomation({
                name: triggerType === "ANY_COMMENT" ? "Any Comment Automation" : `Keyword Automation`,
                triggerType,
                postId: triggerType === "ANY_COMMENT" ? null : selectedPostId,
                keywords: triggerType === "ANY_COMMENT" ? [] : keywords,
                dmMessage,
                commentReplies: autoReplyEnabled ? commentReplies.filter((r) => r.trim() !== "") : [],
            });
            router.push("/dashboard/autodm");
        } catch (error) {
            console.error(error);
            alert("Failed to create automation");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen bg-gray-50 text-gray-900 font-sans">
            {/* Sidebar - Duplicated for simplicity */}
            <aside className="w-64 bg-[#0f0f0f] text-white flex flex-col p-6 hidden md:flex">
                <h1 className="text-2xl font-bold mb-8 tracking-tighter">k3studio.</h1>
                <nav className="flex flex-col gap-4 text-sm font-medium">
                    <Link href="/dashboard" className="py-2 px-3 rounded-md text-gray-400 hover:text-white transition-colors">Dashboard</Link>
                    <Link href="/dashboard/autodm" className="py-2 px-3 rounded-md bg-white/10 text-white">AutoDM</Link>
                    <Link href="/dashboard/store" className="py-2 px-3 rounded-md text-gray-400 hover:text-white transition-colors">Store</Link>
                    <Link href="/dashboard/settings" className="py-2 px-3 rounded-md text-gray-400 hover:text-white transition-colors">Settings</Link>
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col p-6 md:p-10 max-w-4xl mx-auto w-full">
                {/* Header Setup */}
                <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-100">
                    <Link href="/dashboard/autodm" className="text-gray-500 hover:text-black font-medium flex items-center gap-2">
                        ← Back
                    </Link>
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${step === 1 ? "bg-black text-white" : "bg-gray-200 text-gray-500"}`}>1</span>
                            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${step === 2 ? "bg-black text-white" : "bg-gray-200 text-gray-500"}`}>2</span>
                            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${step === 3 ? "bg-black text-white" : "bg-gray-200 text-gray-500"}`}>3</span>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 min-h-[600px] flex flex-col relative">
                    {/* STEP 1: Choose Post */}
                    {step === 1 && (
                        <div className="flex flex-col h-full animate-in fade-in slide-in-from-right-4 duration-300">
                            <h2 className="text-2xl font-bold mb-2 tracking-tight">When someone comments on your Post/Reel</h2>
                            <p className="text-gray-500 mb-8 text-sm">Select the source of the comments that will trigger this automation.</p>

                            <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg mb-8">
                                <button
                                    onClick={() => setTriggerType("SPECIFIC_KEYWORD")}
                                    className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors ${triggerType === "SPECIFIC_KEYWORD" ? "bg-white shadow text-black" : "text-gray-500 hover:text-black"}`}
                                >
                                    Specific Post/Reel
                                </button>
                                <button
                                    onClick={() => setTriggerType("ANY_COMMENT")}
                                    className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors ${triggerType === "ANY_COMMENT" ? "bg-white shadow text-black" : "text-gray-500 hover:text-black"}`}
                                >
                                    Any Post/Reel
                                </button>
                            </div>

                            {triggerType === "SPECIFIC_KEYWORD" ? (
                                <div className="grid grid-cols-3 gap-4 overflow-y-auto mb-16">
                                    {/* Dummy data for posts grid */}
                                    {[1, 2, 3, 4, 5, 6].map((idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => setSelectedPostId(`post_${idx}`)}
                                            className={`relative aspect-square bg-gray-100 rounded-xl overflow-hidden group border-4 transition-all ${selectedPostId === `post_${idx}` ? "border-blue-500" : "border-transparent"}`}
                                        >
                                            {/* eslint-disable-next-line @next/next/no-img-element */}
                                            <img alt="" src={`https://source.unsplash.com/random/400x400?sig=${idx}`} className="object-cover w-full h-full opacity-80 group-hover:opacity-100 transition-opacity" />
                                            {selectedPostId === `post_${idx}` && (
                                                <div className="absolute top-2 right-2 bg-blue-500 text-white p-1 rounded-full">
                                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                                                </div>
                                            )}
                                        </button>
                                    ))}
                                </div>
                            ) : (
                                <div className="flex-1 flex items-center justify-center p-8 bg-blue-50 rounded-xl border border-blue-100 text-blue-800 text-center mb-16">
                                    <p>This automation will run for comments on <strong>ALL</strong> past and future posts and reels on your account.</p>
                                </div>
                            )}

                            <div className="absolute bottom-8 right-8 left-8 flex justify-end">
                                <button
                                    onClick={handleNext}
                                    disabled={triggerType === "SPECIFIC_KEYWORD" && !selectedPostId}
                                    className="bg-black text-white px-8 py-3 rounded-full font-semibold hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                                >
                                    Next Step
                                </button>
                            </div>
                        </div>
                    )}

                    {/* STEP 2: Set Trigger */}
                    {step === 2 && (
                        <div className="flex flex-col h-full animate-in fade-in slide-in-from-right-4 duration-300">
                            <h2 className="text-2xl font-bold mb-2 tracking-tight">Set Trigger & Comment Reply</h2>
                            <p className="text-gray-500 mb-8 text-sm">Define what keywords trigger the DM, and how your account auto-replies to their comment.</p>

                            <div className="mb-8 p-6 border border-gray-100 rounded-2xl bg-gray-50">
                                <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider text-gray-500">Trigger Keywords</h3>
                                <div className="flex gap-2 mb-4">
                                    <input
                                        type="text"
                                        placeholder="E.g. LINK, GUIDE, SEND"
                                        className="flex-1 border px-4 py-2 rounded-lg outline-none focus:ring-2 focus:ring-black"
                                        value={newKeyword}
                                        onChange={(e) => setNewKeyword(e.target.value)}
                                        onKeyDown={(e) => e.key === "Enter" && addKeyword()}
                                    />
                                    <button onClick={addKeyword} className="bg-black text-white px-4 py-2 text-sm font-semibold rounded-lg hover:bg-gray-800">Add</button>
                                </div>
                                {keywords.length > 0 && (
                                    <div className="flex flex-wrap gap-2">
                                        {keywords.map(kw => (
                                            <span key={kw} className="bg-white border text-sm font-medium px-3 py-1 rounded-full flex items-center gap-2">
                                                {kw}
                                                <button onClick={() => removeKeyword(kw)} className="text-gray-400 hover:text-red-500">×</button>
                                            </span>
                                        ))}
                                    </div>
                                )}
                                {keywords.length === 0 && <p className="text-xs text-gray-500 italic">Leaves empty to trigger on ALL comments (excluding page owner).</p>}
                            </div>

                            <div className="mb-16 p-6 border border-gray-100 rounded-2xl">
                                <div className="flex items-center justify-between mb-4">
                                    <div>
                                        <h3 className="font-semibold text-gray-900">Auto-Reply to Comments</h3>
                                        <p className="text-sm text-gray-500">We&apos;ll pick one of these replies randomly.</p>
                                    </div>
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input type="checkbox" className="sr-only peer" checked={autoReplyEnabled} onChange={e => setAutoReplyEnabled(e.target.checked)} />
                                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-black"></div>
                                    </label>
                                </div>

                                {autoReplyEnabled && (
                                    <div className="space-y-3">
                                        {commentReplies.map((reply, index) => (
                                            <input
                                                key={index}
                                                type="text"
                                                placeholder="E.g. Sending you a DM right now! 💛"
                                                className="w-full border px-4 py-2 text-sm rounded-lg outline-none focus:ring-2 focus:ring-black"
                                                value={reply}
                                                maxLength={140}
                                                onChange={(e) => {
                                                    const newReplies = [...commentReplies];
                                                    newReplies[index] = e.target.value;
                                                    setCommentReplies(newReplies);
                                                }}
                                            />
                                        ))}
                                        {commentReplies.length < 3 && (
                                            <button
                                                onClick={() => setCommentReplies([...commentReplies, ""])}
                                                className="text-sm font-semibold text-blue-600 hover:text-blue-800"
                                            >
                                                + Add another reply variation
                                            </button>
                                        )}
                                    </div>
                                )}
                            </div>

                            <div className="absolute bottom-8 right-8 left-8 flex justify-between">
                                <button onClick={handleBack} className="px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors">Back</button>
                                <button onClick={handleNext} className="bg-black text-white px-8 py-3 rounded-full font-semibold hover:bg-gray-800 transition-all">Next Step</button>
                            </div>
                        </div>
                    )}

                    {/* STEP 3: Compose DM */}
                    {step === 3 && (
                        <div className="flex flex-col h-full animate-in fade-in slide-in-from-right-4 duration-300">
                            <h2 className="text-2xl font-bold mb-2 tracking-tight">Compose Direct Message</h2>
                            <p className="text-gray-500 mb-8 text-sm">Write the exact private message that will be sent to the commenter.</p>

                            <div className="flex flex-col md:flex-row gap-8 mb-16">
                                <div className="flex-1">
                                    <textarea
                                        className="w-full border px-4 py-3 rounded-xl min-h-[200px] outline-none focus:ring-2 focus:ring-black resize-none"
                                        placeholder="Hey there! Thanks for your comment. Here is the link you asked for: https://k3studio.com/guide Let me know if you need anything else! 🚀"
                                        value={dmMessage}
                                        onChange={e => setDmMessage(e.target.value)}
                                        maxLength={500}
                                    ></textarea>
                                    <p className="text-right text-xs text-gray-400 mt-2">{dmMessage.length}/500 chars</p>
                                </div>

                                <div className="flex-1 bg-[#f8f9fa] border border-gray-200 rounded-3xl p-6 relative flex flex-col items-center max-w-[300px] mx-auto overflow-hidden shadow-inner">
                                    <div className="w-16 h-1 w-full flex justify-center mb-6">
                                        <span className="w-16 h-1.5 bg-gray-300 rounded-full"></span>
                                    </div>
                                    <div className="w-full flex-1 flex flex-col justify-end pb-4">
                                        <div className="bg-blue-500 text-white p-3 rounded-2xl rounded-br-sm text-sm self-end break-words max-w-full relative shadow-sm">
                                            {dmMessage || "Message preview..."}
                                        </div>
                                        <div className="flex gap-2 mt-4 items-center">
                                            <div className="w-6 h-6 rounded-full bg-gray-300 flex-shrink-0"></div>
                                            <div className="h-8 bg-gray-200 border rounded-full w-full opacity-50"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="absolute bottom-8 right-8 left-8 flex justify-between">
                                <button onClick={handleBack} className="px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors">Back</button>
                                <button
                                    onClick={handleSave}
                                    disabled={loading || dmMessage.trim().length === 0}
                                    className="bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 disabled:opacity-50 transition-all flex items-center gap-2 shadow-md shadow-blue-500/20"
                                >
                                    {loading ? (
                                        <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                                    ) : "Launch Automation 🚀"}
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}

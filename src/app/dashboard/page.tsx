import Link from "next/link";
import { PrismaClient } from "@prisma/client";
import ConnectInstagramButton from "@/components/ConnectInstagramButton";

export const dynamic = 'force-dynamic';

const prisma = new PrismaClient();

export default async function DashboardPage() {
    // Fetch dummy or first user for this demo
    const user = await prisma.user.findFirst();
    const instagramAccount = await prisma.instagramAccount.findFirst({
        where: { userId: user?.id },
    });

    const automations = await prisma.automation.findMany({
        where: { userId: user?.id },
        orderBy: { createdAt: 'desc' },
        take: 5
    });

    const isConnected = !!instagramAccount;
    const hasAutomations = automations.length > 0;

    return (
        <div className="flex min-h-screen bg-gray-50 text-gray-900 font-sans">
            {/* Sidebar */}
            <aside className="w-64 bg-[#0f0f0f] text-white flex flex-col p-6">
                <h1 className="text-2xl font-bold mb-8 tracking-tighter">k3studio.</h1>
                <nav className="flex flex-col gap-4 text-sm font-medium">
                    <Link href="/dashboard" className="py-2 px-3 rounded-md bg-white/10 text-white">Dashboard</Link>
                    <Link href="/dashboard/autodm" className="py-2 px-3 rounded-md text-gray-400 hover:text-white transition-colors">AutoDM</Link>
                    <Link href="/dashboard/store" className="py-2 px-3 rounded-md text-gray-400 hover:text-white transition-colors">Store</Link>
                    <Link href="/dashboard/payments" className="py-2 px-3 rounded-md text-gray-400 hover:text-white transition-colors">Payments</Link>
                    <Link href="/dashboard/audience" className="py-2 px-3 rounded-md text-gray-400 hover:text-white transition-colors">Audience</Link>
                    <Link href="/dashboard/settings" className="py-2 px-3 rounded-md text-gray-400 hover:text-white transition-colors">Settings</Link>
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col">
                {/* Topbar */}
                <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-10">
                    <h2 className="text-xl font-semibold">Overview</h2>
                    <div className="flex items-center gap-4">
                        {isConnected ? (
                            <div className="flex items-center gap-3 bg-gray-50 px-4 py-2 rounded-full border border-gray-100">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={instagramAccount?.profilePicUrl || ''} alt="avatar" className="w-8 h-8 rounded-full bg-gray-200" />
                                <span className="font-semibold text-sm">@{instagramAccount?.username}</span>
                            </div>
                        ) : (
                            <div className="flex items-center gap-4">
                                <span className="text-sm text-gray-500">Not connected</span>
                                <ConnectInstagramButton />
                            </div>
                        )}
                    </div>
                </header>

                {/* Dashboard Content */}
                <div className="p-10 max-w-6xl w-full">
                    {/* Getting Started Checklist */}
                    <section className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm mb-8">
                        <h3 className="text-lg font-semibold mb-6">Getting Started</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="flex items-start gap-4">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${isConnected ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-400'}`}>
                                    {isConnected ? '✓' : '1'}
                                </div>
                                <div>
                                    <h4 className="font-semibold text-gray-900">Connect Instagram</h4>
                                    <p className="text-sm text-gray-500 mt-1">Link your Business account.</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${hasAutomations ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-400'}`}>
                                    {hasAutomations ? '✓' : '2'}
                                </div>
                                <div>
                                    <h4 className="font-semibold text-gray-900">Create Automation</h4>
                                    <p className="text-sm text-gray-500 mt-1">Set up your first AutoDM.</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold bg-gray-100 text-gray-400`}>
                                    3
                                </div>
                                <div>
                                    <h4 className="font-semibold text-gray-900">Launch & Grow</h4>
                                    <p className="text-sm text-gray-500 mt-1">Watch your audience scale.</p>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Stats Cards */}
                    <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <div className="bg-white p-6 justify-center rounded-2xl border border-gray-100 shadow-sm flex flex-col">
                            <span className="text-gray-500 text-sm font-medium mb-2">Total DMs Sent</span>
                            {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                            <span className="text-3xl font-bold">{automations.reduce((acc: number, curr: any) => acc + curr.totalDmsSent, 0)}</span>
                        </div>
                        <div className="bg-white p-6 justify-center rounded-2xl border border-gray-100 shadow-sm flex flex-col">
                            <span className="text-gray-500 text-sm font-medium mb-2">Active Automations</span>
                            {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                            <span className="text-3xl font-bold">{automations.filter((a: any) => a.isActive).length}</span>
                        </div>
                        <div className="bg-white p-6 justify-center rounded-2xl border border-gray-100 shadow-sm flex flex-col">
                            <span className="text-gray-500 text-sm font-medium mb-2">Followers Gained</span>
                            <span className="text-3xl font-bold flex items-center gap-2">
                                0
                                <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-md font-medium">Locked 🔒</span>
                            </span>
                        </div>
                    </section>

                    {/* Recent Automations */}
                    <section className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-semibold">Recent Automations</h3>
                            <Link href="/dashboard/autodm" className="text-sm font-medium text-blue-600 hover:text-blue-700">View All</Link>
                        </div>
                        {automations.length > 0 ? (
                            <div className="flex flex-col gap-4">
                                {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                                {automations.map((automation: any) => (
                                    <div key={automation.id} className="flex items-center justify-between p-4 border border-gray-100 rounded-xl">
                                        <div>
                                            <h4 className="font-semibold">{automation.name}</h4>
                                            <p className="text-sm text-gray-500 mt-1">{automation.triggerType === 'ANY_COMMENT' ? 'Any Post' : 'Specific Post'} • {automation.totalDmsSent} DMs sent</p>
                                        </div>
                                        <span className={`px-3 py-1 text-xs font-semibold rounded-full ${automation.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                                            {automation.isActive ? 'Active' : 'Disabled'}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-10">
                                <p className="text-gray-500 mb-4">You haven&apos;t created any automations yet.</p>
                                <Link href="/dashboard/autodm/create" className="bg-black text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-gray-800 transition-colors inline-block">
                                    Create First Automation
                                </Link>
                            </div>
                        )}
                    </section>
                </div>
            </main>
        </div>
    );
}

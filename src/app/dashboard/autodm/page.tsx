import Link from "next/link";
import { PrismaClient } from "@prisma/client";

export const dynamic = 'force-dynamic';

const prisma = new PrismaClient();

export default async function AutoDMPage() {
    const user = await prisma.user.findFirst();
    const automations = await prisma.automation.findMany({
        where: { userId: user?.id },
        orderBy: { createdAt: 'desc' },
    });

    return (
        <div className="flex min-h-screen bg-gray-50 text-gray-900 font-sans">
            {/* Sidebar - Duplicated for simplicity but generally should be a layout component */}
            <aside className="w-64 bg-[#0f0f0f] text-white flex flex-col p-6">
                <h1 className="text-2xl font-bold mb-8 tracking-tighter">k3studio.</h1>
                <nav className="flex flex-col gap-4 text-sm font-medium">
                    <Link href="/dashboard" className="py-2 px-3 rounded-md text-gray-400 hover:text-white transition-colors">Dashboard</Link>
                    <Link href="/dashboard/autodm" className="py-2 px-3 rounded-md bg-white/10 text-white">AutoDM</Link>
                    <Link href="/dashboard/store" className="py-2 px-3 rounded-md text-gray-400 hover:text-white transition-colors">Store</Link>
                    <Link href="/dashboard/payments" className="py-2 px-3 rounded-md text-gray-400 hover:text-white transition-colors">Payments</Link>
                    <Link href="/dashboard/audience" className="py-2 px-3 rounded-md text-gray-400 hover:text-white transition-colors">Audience</Link>
                    <Link href="/dashboard/settings" className="py-2 px-3 rounded-md text-gray-400 hover:text-white transition-colors">Settings</Link>
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col p-10 max-w-6xl w-full">
                {/* Header */}
                <div className="flex items-center justify-between mb-8 pb-6 border-b border-gray-100">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight mb-2">AutoDM</h1>
                        <p className="text-gray-500 text-sm">Automate your Instagram DMs when people comment on your posts.</p>
                    </div>
                    <Link href="/dashboard/autodm/create" className="bg-black text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-gray-800 transition-colors shadow-sm">
                        + Create Automation
                    </Link>
                </div>

                {/* Stats Row */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col">
                        <span className="text-gray-500 text-sm font-medium mb-1">DMs Sent</span>
                        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                        <span className="text-3xl font-bold text-gray-900">{automations.reduce((acc: number, curr: any) => acc + curr.totalDmsSent, 0)}</span>
                    </div>
                    <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex flex-col opacity-60">
                        <span className="text-gray-500 text-sm font-medium mb-1">Emails Collected</span>
                        <span className="text-3xl font-bold text-gray-400 flex items-center gap-2">
                            0 <span className="text-xs bg-gray-100 px-2 py-0.5 rounded text-gray-500 border border-gray-200">🔒</span>
                        </span>
                    </div>
                    <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex flex-col opacity-60">
                        <span className="text-gray-500 text-sm font-medium mb-1">Followers Gained</span>
                        <span className="text-3xl font-bold text-gray-400 flex items-center gap-2">
                            0 <span className="text-xs bg-gray-100 px-2 py-0.5 rounded text-gray-500 border border-gray-200">🔒</span>
                        </span>
                    </div>
                </div>

                {/* Automations Table */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col min-h-64">
                    <div className="p-4 border-b border-gray-50 flex justify-between items-center bg-gray-50">
                        <input type="text" placeholder="Search automations..." className="text-sm px-4 py-2 border w-64 border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-black" />
                    </div>

                    {automations.length > 0 ? (
                        <table className="w-full text-left text-sm whitespace-nowrap">
                            <thead className="bg-white border-b border-gray-100 text-gray-500 uppercase font-semibold text-xs tracking-wider">
                                <tr>
                                    <th className="px-6 py-4">Automation</th>
                                    <th className="px-6 py-4">Trigger</th>
                                    <th className="px-6 py-4">Runs</th>
                                    <th className="px-6 py-4">Button Clicks</th>
                                    <th className="px-6 py-4">Status</th>
                                    <th className="px-6 py-4"></th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50 text-gray-900">
                                {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                                {automations.map((automation: any) => (
                                    <tr key={automation.id} className="hover:bg-gray-50/50 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="font-semibold text-base">{automation.name}</div>
                                            <div className="text-xs text-gray-400 max-w-xs truncate mt-0.5">{automation.dmMessage}</div>
                                        </td>
                                        <td className="px-6 py-4 font-medium text-gray-700">
                                            {automation.triggerType === "ANY_COMMENT" ? "Any Comment" : `Keyword: ${automation.keywords}`}
                                        </td>
                                        <td className="px-6 py-4">{automation.totalRuns}</td>
                                        <td className="px-6 py-4">{automation.totalButtonClicks}</td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${automation.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                                                {automation.isActive ? 'Enabled' : 'Disabled'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button className="text-gray-400 hover:text-black font-bold p-2 outline-none">•••</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    ) : (
                        <div className="flex flex-col items-center justify-center p-16 text-center h-full">
                            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                                <svg className="w-8 h-8 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold mb-2 text-gray-900">No automations yet</h3>
                            <p className="text-gray-500 mb-6 max-w-sm">Create an automation to instantly reply to comments and send DMs to your audience.</p>
                            <Link href="/dashboard/autodm/create" className="bg-black text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-gray-800 transition-colors shadow-sm inline-flex items-center gap-2">
                                <span>Create your first automation</span>
                            </Link>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}

'use client';

import { Bell, Search, Menu } from 'lucide-react';

export default function DashboardHeader() {
    return (
        <header className="h-20 bg-white border-b border-slate-200 px-8 flex items-center justify-between sticky top-0 z-40">
            {/* Search / Context */}
            <div className="flex items-center gap-4">
                <h2 className="text-xl font-bold text-slate-800">Dashboard Overview</h2>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-6">
                <div className="relative">
                    <input
                        type="text"
                        placeholder="Search..."
                        className="pl-10 pr-4 py-2 rounded-full border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 w-64 text-sm"
                    />
                    <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                </div>

                <button className="relative p-2 text-slate-400 hover:text-amber-500 transition-colors">
                    <Bell size={20} />
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                </button>
            </div>
        </header>
    );
}

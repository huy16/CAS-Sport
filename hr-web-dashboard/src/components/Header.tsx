'use client';

import React from 'react';
import { Search, Bell, Zap } from 'lucide-react';

export default function Header() {
    return (
        <header className="h-16 bg-white/90 backdrop-blur-md border-b border-slate-200 flex items-center justify-between px-6 sticky top-0 z-20 shadow-sm shrink-0">
            <div>
                <h1 className="text-xl font-black text-slate-800 tracking-tight flex items-center gap-1.5">
                    <span className="bg-gradient-to-r from-[#0054A6] to-[#F58E1D] text-transparent bg-clip-text">Năng lượng CAS</span>
                    <Zap className="text-[#F58E1D] fill-[#F58E1D]" size={20} />
                </h1>
                <p className="text-xs font-medium text-slate-500 mt-0.5">Theo dõi hoạt động thể chất</p>
            </div>

            <div className="flex items-center gap-5">
                <div className="relative group">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#0054A6] transition-colors" size={16} />
                    <input type="text" placeholder="Tìm kiếm nhân viên..." className="pl-9 pr-4 py-2 bg-slate-100/80 hover:bg-slate-200/50 border border-transparent focus:border-[#0054A6]/20 rounded-full text-xs w-64 focus:outline-none focus:ring-4 focus:ring-[#0054A6]/10 transition-all focus:bg-white" />
                </div>
                <button aria-label="Notifications" className="p-2 text-slate-500 hover:text-[#0054A6] bg-slate-100 hover:bg-[#0054A6]/10 rounded-full relative transition-colors">
                    <Bell size={18} />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#F58E1D] rounded-full border-2 border-white animate-pulse"></span>
                </button>
            </div>
        </header>
    );
}

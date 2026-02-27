'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Activity, Users, CheckCircle } from 'lucide-react';

const CasLogoSvg = () => (
    <svg viewBox="0 0 400 120" className="h-8 w-auto pt-1">
        <text x="5" y="100" fontFamily="Impact, Arial Black, sans-serif" fontWeight="900" fontSize="120" fontStyle="italic" fill="#0054A6" letterSpacing="-5">CAS</text>
        <path d="M 120 110 Q 230 40 370 45 Q 260 70 120 110 Z" fill="#F58E1D" />
    </svg>
);

export default function Sidebar() {
    const pathname = usePathname();

    const navItems = [
        { name: 'Bảng điều khiển', href: '/', icon: Activity },
        { name: 'Danh sách Nhân viên', href: '/employees', icon: Users },
        { name: 'Xét duyệt Hoạt động', href: '/approvals', icon: CheckCircle },
    ];

    return (
        <aside className="w-56 bg-gradient-to-b from-[#0054A6] to-[#002855] text-white border-r border-[#002855]/50 flex flex-col hidden md:flex shadow-xl z-20 shrink-0">

            {/* Sidebar Header with Logo */}
            <div className="h-20 flex items-center px-5 border-b border-white/10 bg-[#002855]/30">
                <div className="bg-white px-2 py-1.5 rounded-lg shadow-md flex items-center justify-center w-full">
                    <CasLogoSvg />
                </div>
            </div>

            <nav className="flex-1 px-3 py-6 space-y-2 text-sm font-medium">
                {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    const Icon = item.icon;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${isActive
                                    ? 'bg-white/10 text-white shadow-sm border border-white/10 backdrop-blur-sm relative overflow-hidden group'
                                    : 'text-white/70 hover:text-white hover:bg-white/5'
                                }`}
                        >
                            {isActive && (
                                <div className="absolute inset-0 bg-gradient-to-r from-[#F58E1D]/30 to-transparent opacity-100"></div>
                            )}
                            <Icon size={18} className={isActive ? 'text-[#F58E1D]' : ''} />
                            <span className="relative z-10">{item.name}</span>
                        </Link>
                    );
                })}
            </nav>

            <div className="p-3 border-t border-white/10 bg-[#001f42]/50 backdrop-blur-md pb-5">
                <div className="flex items-center gap-2.5 px-1.5">
                    <div className="w-8 h-8 rounded-full bg-[#F58E1D] flex items-center justify-center text-white text-xs font-bold shadow-lg shadow-[#F58E1D]/40 ring-2 ring-white/20">HR</div>
                    <div className="text-xs">
                        <p className="font-semibold text-white truncate">Đội ngũ Admin</p>
                        <p className="text-white/60 mt-0.5 truncate flex-shrink-0" style={{ fontSize: '10px' }}>admin@cas.com.vn</p>
                    </div>
                </div>
            </div>
        </aside>
    );
}

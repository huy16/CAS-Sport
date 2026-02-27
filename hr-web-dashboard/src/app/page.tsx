'use client';

import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Activity, Users, CheckCircle, Clock, Search, Bell, MapPin, Image as ImageIcon, Zap, Trophy, TrendingUp } from 'lucide-react';

const userRegistrationData = [
  { name: 'T2', active: 40 },
  { name: 'T3', active: 30 },
  { name: 'T4', active: 55 },
  { name: 'T5', active: 45 },
  { name: 'T6', active: 60 },
  { name: 'T7', active: 80 },
  { name: 'CN', active: 95 },
];

const sportDistribution = [
  { name: 'Chạy bộ', count: 120 },
  { name: 'Bóng đá', count: 85 },
  { name: 'Cầu lông', count: 65 },
  { name: 'Bơi lội', count: 30 },
];

const CasLogoSvg = () => (
  <svg viewBox="0 0 400 120" className="h-10 w-auto pt-1">
    <text x="5" y="100" fontFamily="Impact, Arial Black, sans-serif" fontWeight="900" fontSize="120" fontStyle="italic" fill="#0054A6" letterSpacing="-5">CAS</text>
    <path d="M 120 110 Q 230 40 370 45 Q 260 70 120 110 Z" fill="#F58E1D" />
  </svg>
);

export default function Dashboard() {
  return (
    <div className="flex h-screen w-full bg-[#f4f7fa] font-sans">

      {/* Sidebar - Dynamically Styled with Solid CAS Blue */}
      <aside className="w-64 bg-gradient-to-b from-[#0054A6] to-[#002855] text-white border-r border-[#002855]/50 flex flex-col hidden md:flex shadow-2xl z-20 shrink-0">

        {/* Sidebar Header with Logo */}
        <div className="h-24 flex items-center px-6 border-b border-white/10 bg-[#002855]/30">
          <div className="bg-white px-3 py-1.5 rounded-xl shadow-lg flex items-center justify-center w-full">
            <CasLogoSvg />
          </div>
        </div>

        <nav className="flex-1 px-4 py-8 space-y-3 text-sm font-medium">
          <a href="#" className="flex items-center gap-3 px-4 py-3 bg-white/10 text-white rounded-xl shadow-sm border border-white/10 backdrop-blur-sm relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-r from-[#F58E1D]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <Activity size={20} className="text-[#F58E1D]" />
            <span className="relative z-10">Bảng điều khiển</span>
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-white/70 hover:text-white hover:bg-white/5 rounded-xl transition-colors">
            <Users size={20} /> Danh sách Nhân viên
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-white/70 hover:text-white hover:bg-white/5 rounded-xl transition-colors">
            <CheckCircle size={20} /> Xét duyệt Hoạt động
          </a>
        </nav>

        <div className="p-4 border-t border-white/10 bg-[#001f42]/50 backdrop-blur-md pb-6">
          <div className="flex items-center gap-3 px-2">
            <div className="w-10 h-10 rounded-full bg-[#F58E1D] flex items-center justify-center text-white font-bold shadow-lg shadow-[#F58E1D]/40 ring-2 ring-white/20">HR</div>
            <div className="text-sm">
              <p className="font-semibold text-white">Đội ngũ Admin</p>
              <p className="text-white/60 text-xs mt-0.5">admin@cas.com.vn</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden relative bg-[#f4f7fa]">

        {/* Decorative Background Element */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#0054A6]/5 rounded-full blur-[100px] -z-10 pointer-events-none -translate-y-1/2 translate-x-1/3"></div>

        {/* Header */}
        <header className="h-20 bg-white/90 backdrop-blur-lg border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-20 shadow-sm">
          <div>
            <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-2">
              <span className="bg-gradient-to-r from-[#0054A6] to-[#F58E1D] text-transparent bg-clip-text">Năng lượng CAS</span>
              <Zap className="text-[#F58E1D] fill-[#F58E1D]" size={24} />
            </h1>
            <p className="text-sm font-medium text-slate-500 mt-0.5">Theo dõi hoạt động thể chất nội bộ</p>
          </div>

          <div className="flex items-center gap-6">
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#0054A6] transition-colors" size={18} />
              <input type="text" placeholder="Tìm kiếm nhân viên..." className="pl-11 pr-4 py-2.5 bg-slate-100/80 hover:bg-slate-200/50 border border-transparent focus:border-[#0054A6]/20 rounded-full text-sm w-72 focus:outline-none focus:ring-4 focus:ring-[#0054A6]/10 transition-all focus:bg-white" />
            </div>
            <button aria-label="Notifications" className="p-2.5 text-slate-500 hover:text-[#0054A6] bg-slate-100 hover:bg-[#0054A6]/10 rounded-full relative transition-colors">
              <Bell size={20} />
              <span className="absolute top-2 right-2.5 w-2.5 h-2.5 bg-[#F58E1D] rounded-full border-2 border-white animate-pulse"></span>
            </button>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-8 relative z-10">

          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">

            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/40 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-[#0054A6]/10 transition-all duration-300 group">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-slate-500 group-hover:text-[#0054A6] transition-colors">Tổng NV Tham gia</h3>
                <div className="w-12 h-12 rounded-2xl bg-[#0054A6]/10 text-[#0054A6] flex items-center justify-center group-hover:bg-[#0054A6] group-hover:text-white transition-colors duration-300">
                  <Users size={24} />
                </div>
              </div>
              <div className="flex items-end gap-2">
                <h2 className="text-4xl font-black text-slate-800 tracking-tight">342</h2>
                <span className="text-sm font-semibold text-slate-400 mb-1.5">/ 500 NV</span>
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/40 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-[#F58E1D]/20 transition-all duration-300 group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#F58E1D]/5 rounded-bl-full -z-10 group-hover:scale-125 transition-transform duration-500"></div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-slate-500 group-hover:text-[#F58E1D] transition-colors">Tỷ lệ Tham gia</h3>
                <div className="w-12 h-12 rounded-2xl bg-[#F58E1D]/10 text-[#F58E1D] flex items-center justify-center group-hover:bg-[#F58E1D] group-hover:text-white transition-colors duration-300">
                  <TrendingUp size={24} />
                </div>
              </div>
              <div className="flex items-end gap-2">
                <h2 className="text-4xl font-black text-slate-800 tracking-tight">68.4<span className="text-2xl">%</span></h2>
                <span className="text-sm font-bold text-[#F58E1D] mb-1.5 flex items-center"><Activity size={12} className="mr-1" /> Tăng đều</span>
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/40 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-[#0054A6]/10 transition-all duration-300 group">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-slate-500 group-hover:text-[#0054A6] transition-colors">Số lượt Check-in (Tuần)</h3>
                <div className="w-12 h-12 rounded-2xl bg-[#0054A6]/10 text-[#0054A6] flex items-center justify-center group-hover:bg-[#0054A6] group-hover:text-white transition-colors duration-300">
                  <CheckCircle size={24} />
                </div>
              </div>
              <div className="flex items-end gap-2">
                <h2 className="text-4xl font-black text-slate-800 tracking-tight">1,204</h2>
              </div>
            </div>

            <div className="bg-gradient-to-br from-white to-[#F58E1D]/5 p-6 rounded-3xl border-2 border-dashed border-slate-200 hover:border-[#F58E1D] hover:bg-[#F58E1D]/10 transition-all duration-300 cursor-pointer group flex items-center justify-center flex-col text-center">
              <div className="w-14 h-14 rounded-2xl bg-white shadow-md text-[#F58E1D] flex items-center justify-center mb-3 group-hover:scale-110 group-hover:bg-[#F58E1D] group-hover:text-white transition-all duration-300">
                <Clock size={28} />
              </div>
              <div className="flex items-baseline gap-1.5 mb-1">
                <h2 className="text-3xl font-black text-slate-800 tracking-tight group-hover:text-[#0054A6]">18</h2>
                <span className="text-sm font-bold text-slate-500 group-hover:text-[#F58E1D] uppercase tracking-wider">Yêu cầu</span>
              </div>
              <h3 className="text-sm font-bold text-slate-400 group-hover:text-[#0054A6]">Chờ HR Duyệt</h3>
            </div>
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">

            <div className="lg:col-span-2 bg-white p-6 lg:p-8 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/30 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-[#0054A6] to-[#F58E1D]"></div>
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-xl font-bold text-slate-800 mb-1">Mức độ tham gia</h3>
                  <p className="text-sm font-medium text-slate-500">Thống kê lượt check-in 7 ngày qua</p>
                </div>
                <div className="px-4 py-2 rounded-xl bg-[#0054A6]/10 text-[#0054A6] text-sm font-bold tracking-wide">
                  Tuần này
                </div>
              </div>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={userRegistrationData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorActive" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#0054A6" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#0054A6" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontWeight: 600, fontSize: 13 }} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontWeight: 600, fontSize: 13 }} dx={-10} />
                    <Tooltip
                      contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 25px -5px rgb(0 0 0 / 0.1)', padding: '12px 16px', fontWeight: 'bold' }}
                      cursor={{ stroke: '#F58E1D', strokeWidth: 2, strokeDasharray: '4 4' }}
                      itemStyle={{ color: '#0054A6' }}
                    />
                    <Area type="monotone" dataKey="active" stroke="#0054A6" strokeWidth={4} fillOpacity={1} fill="url(#colorActive)" name="Lượt check-in" activeDot={{ r: 8, fill: '#F58E1D', stroke: '#fff', strokeWidth: 3 }} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white p-6 lg:p-8 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/30 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#F58E1D]/5 rounded-bl-[100px] -z-10"></div>
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h3 className="text-xl font-bold text-slate-800 mb-1 flex items-center gap-2"><Trophy size={20} className="text-[#F58E1D]" /> Top Bộ Môn</h3>
                  <p className="text-sm font-medium text-slate-500">Phân bổ hoạt động</p>
                </div>
              </div>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={sportDistribution} layout="vertical" margin={{ top: 0, right: 10, left: 10, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" />
                    <XAxis type="number" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                    <YAxis type="category" dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#475569', fontWeight: 700, fontSize: 13 }} width={80} />
                    <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 25px -5px rgb(0 0 0 / 0.1)', fontWeight: 'bold' }} />
                    <Bar dataKey="count" fill="#F58E1D" radius={[0, 8, 8, 0]} barSize={24} name="Số lượt" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

          </div>

          {/* Recent Acivity Table */}
          <div className="bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/30 overflow-hidden">
            <div className="p-6 lg:p-8 border-b border-slate-100 flex justify-between items-center bg-white/50 backdrop-blur-sm">
              <div>
                <h3 className="text-xl font-bold text-slate-800 mb-1">Nhật ký Check-in</h3>
                <p className="text-sm font-medium text-slate-500">Dữ liệu theo thời gian thực</p>
              </div>
              <button className="px-5 py-2.5 rounded-xl text-sm font-bold text-[#0054A6] bg-[#0054A6]/10 hover:bg-[#0054A6]/20 transition-colors">Xem toàn bộ</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse whitespace-nowrap">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-widest border-b border-slate-200">
                    <th className="px-8 py-5">Nhân viên</th>
                    <th className="px-6 py-5">Thời điểm</th>
                    <th className="px-6 py-5">Bộ môn</th>
                    <th className="px-6 py-5">Minh chứng</th>
                    <th className="px-8 py-5 text-right">Trạng thái</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  <tr className="border-b border-slate-100 hover:bg-slate-50/80 transition-colors group">
                    <td className="px-8 py-5 flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-[#0054A6] text-white flex items-center justify-center font-bold shadow-md shadow-[#0054A6]/30 group-hover:scale-110 transition-transform">M</div>
                      <div>
                        <span className="font-bold text-slate-800 block text-base">Minh Nguyễn</span>
                        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Phòng IT</span>
                      </div>
                    </td>
                    <td className="px-6 py-5 font-semibold text-slate-600">Hôm nay, 17:30</td>
                    <td className="px-6 py-5">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 font-bold border border-slate-200">
                        Chạy bộ
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-2.5 font-semibold text-slate-600">
                        <div className="p-1.5 rounded-md bg-green-50"><MapPin size={16} className="text-green-500" /></div> Bản đồ GPS
                      </div>
                    </td>
                    <td className="px-8 py-5 text-right"><span className="inline-block px-3 py-1.5 rounded-lg text-xs font-bold bg-green-50 text-green-700 border border-green-200">Hệ thống duyệt</span></td>
                  </tr>
                  <tr className="border-b border-slate-100 hover:bg-slate-50/80 transition-colors group">
                    <td className="px-8 py-5 flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-[#F58E1D] text-white flex items-center justify-center font-bold shadow-md shadow-[#F58E1D]/30 group-hover:scale-110 transition-transform">H</div>
                      <div>
                        <span className="font-bold text-slate-800 block text-base">Hoa Trần</span>
                        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Kế toán</span>
                      </div>
                    </td>
                    <td className="px-6 py-5 font-semibold text-slate-600">Hôm nay, 18:00</td>
                    <td className="px-6 py-5">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 font-bold border border-slate-200">
                        Cầu lông
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-2.5 font-semibold text-slate-600">
                        <div className="p-1.5 rounded-md bg-blue-50"><ImageIcon size={16} className="text-blue-500" /></div> Ảnh chụp sân
                      </div>
                    </td>
                    <td className="px-8 py-5 text-right">
                      <button className="px-4 py-2 rounded-xl text-xs font-bold bg-[#F58E1D] text-white hover:bg-[#d97c17] hover:shadow-lg hover:shadow-[#F58E1D]/30 transition-all cursor-pointer border-none inline-flex items-center gap-1.5">
                        <Clock size={14} /> Duyệt ngay
                      </button>
                    </td>
                  </tr>
                  <tr className="hover:bg-slate-50/80 transition-colors group">
                    <td className="px-8 py-5 flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-slate-300 text-slate-600 flex items-center justify-center font-bold shadow-inner group-hover:scale-110 transition-transform">D</div>
                      <div>
                        <span className="font-bold text-slate-800 block text-base">Đạt Lê</span>
                        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Sales</span>
                      </div>
                    </td>
                    <td className="px-6 py-5 font-semibold text-slate-600">Hôm qua, 19:15</td>
                    <td className="px-6 py-5">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 font-bold border border-slate-200">
                        Bóng đá
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-2.5 font-semibold text-slate-600">
                        <div className="p-1.5 rounded-md bg-purple-50"><CheckCircle size={16} className="text-purple-500" /></div> Quét mã QR
                      </div>
                    </td>
                    <td className="px-8 py-5 text-right"><span className="inline-block px-3 py-1.5 rounded-lg text-xs font-bold bg-green-50 text-green-700 border border-green-200">Hệ thống duyệt</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}

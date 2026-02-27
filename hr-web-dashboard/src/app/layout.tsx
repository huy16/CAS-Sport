import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'HR Sports Tracking | Admin',
  description: 'Manage company sports activities and wellness',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-[#f4f7fa] text-slate-900 h-screen overflow-hidden flex w-full`}>
        <Sidebar />
        <main className="flex-1 flex flex-col overflow-hidden relative bg-[#f4f7fa]">
          {/* Decorative Background Element */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#0054A6]/5 rounded-full blur-[80px] -z-10 pointer-events-none -translate-y-1/2 translate-x-1/3"></div>
          <Header />
          <div className="flex-1 overflow-y-auto p-6 relative z-10 w-full">
            {children}
          </div>
        </main>
      </body>
    </html>
  );
}

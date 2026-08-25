'use client';

import React from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { Loader2, Layers } from 'lucide-react';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { status } = useSession();
  const router = useRouter();

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-[#060a13] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-500 via-indigo-500 to-cyan-400 p-[2px] shadow-2xl shadow-indigo-500/30 animate-pulse">
            <div className="w-full h-full bg-white dark:bg-[#060a13] rounded-[14px] flex items-center justify-center">
              <Layers className="w-6 h-6 text-indigo-500 dark:text-indigo-400" />
            </div>
          </div>
          <div className="text-center space-y-1">
            <p className="text-sm font-semibold text-slate-900 dark:text-white">StudioFlow</p>
            <p className="text-[11px] text-slate-500 font-mono">Initializing session...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#060a13] text-slate-900 dark:text-slate-100 flex selection:bg-indigo-500/30 selection:text-white relative">
      {/* Mesh Gradient Background */}
      <div className="mesh-gradient" />
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto max-h-screen">
        {children}
      </div>
    </div>
  );
}

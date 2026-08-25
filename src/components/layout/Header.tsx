'use client';

import React from 'react';
import { useTenant } from '@/components/Providers';
import { Sparkles, Bot, Shield, CheckCircle2, Bell, Command, Search, Calendar } from 'lucide-react';
import { HeaderThemeToggle } from '@/components/theme/ThemeToggle';

interface HeaderProps {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}

export function Header({ title, subtitle, action }: HeaderProps) {
  const { currentTenant } = useTenant();
  const isVows = currentTenant.slug === 'vows-and-frames';

  return (
    <header className="h-[72px] border-b border-slate-800/50 bg-[#090E1A]/90 dark:bg-[#090E1A]/90 backdrop-blur-xl px-8 flex items-center justify-between sticky top-0 z-20">
      <div className="min-w-0">
        <div className="flex items-center gap-3">
          <h1 className="text-lg font-bold text-white tracking-tight">{title}</h1>
          <span
            className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full border ${
              isVows
                ? 'bg-amber-500/8 text-amber-400/90 border-amber-500/20'
                : 'bg-indigo-500/8 text-indigo-400/90 border-indigo-500/20'
            }`}
          >
            {currentTenant.name}
          </span>
        </div>
        {subtitle && <p className="text-[11px] text-slate-500 mt-0.5 truncate">{subtitle}</p>}
      </div>

      <div className="flex items-center gap-3">
        {/* Live AI Engine Status Pill */}
        <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/80 border border-slate-800/60 text-[11px] text-slate-400">
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
          </span>
          <Bot className="w-3.5 h-3.5 text-indigo-400" />
          <span className="font-medium">Claude 3.5 Sonnet</span>
          <span className="text-[9px] text-emerald-500 font-mono font-bold">LIVE</span>
        </div>

        {/* Date */}
        <div className="hidden md:flex items-center gap-1.5 text-[11px] text-slate-500">
          <Calendar className="w-3.5 h-3.5" />
          {new Date().toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric' })}
        </div>

        {/* Theme Switcher Toggle */}
        <HeaderThemeToggle />

        {/* Notifications */}
        <button className="relative p-2 rounded-xl text-slate-500 hover:text-slate-300 hover:bg-slate-800/50 transition-colors">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-indigo-500 rounded-full" />
        </button>

        {action && <div>{action}</div>}
      </div>
    </header>
  );
}

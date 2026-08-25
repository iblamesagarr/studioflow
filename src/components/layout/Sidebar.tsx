'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut, useSession } from 'next-auth/react';
import { useTenant } from '@/components/Providers';
import {
  LayoutDashboard,
  Sparkles,
  Kanban,
  ReceiptText,
  ExternalLink,
  ShieldCheck,
  LogOut,
  Building2,
  ChevronDown,
  Layers,
  Users,
  Search,
  Command,
  Activity,
  Settings,
  HelpCircle,
  Bell,
  ChevronLeft,
  Globe,
  MessageCircle,
} from 'lucide-react';
import { ThemeToggle } from '@/components/theme/ThemeToggle';

export function Sidebar() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const { currentTenant, switchTenant, isLoading } = useTenant();
  const [collapsed, setCollapsed] = useState(false);

  const isVows = currentTenant.slug === 'vows-and-frames';

  const navItems = [
    {
      name: 'Overview',
      href: '/dashboard',
      icon: LayoutDashboard,
      description: 'Metrics & KPIs',
    },
    {
      name: 'Inquiries & AI Triage',
      href: '/dashboard/inquiries',
      icon: Sparkles,
      badge: 'AI',
      description: 'Lead scoring',
    },
    {
      name: 'Bookings Pipeline',
      href: '/dashboard/bookings',
      icon: Kanban,
      description: 'Kanban board',
    },
    {
      name: 'Invoices & Payments',
      href: '/dashboard/invoices',
      icon: ReceiptText,
      description: 'Revenue tracking',
    },
    {
      name: 'Client Directory',
      href: '/dashboard/clients',
      icon: Users,
      description: 'CRM contacts',
    },
  ];

  return (
    <aside
      className={`${
        collapsed ? 'w-[72px]' : 'w-72'
      } bg-white/95 dark:bg-[#0A0F1E]/95 backdrop-blur-xl border-r border-slate-200 dark:border-slate-800/60 flex flex-col justify-between shrink-0 select-none transition-all duration-300 relative shadow-sm`}
    >
      <div>
        {/* Logo & Brand Header */}
        <div className="p-5 border-b border-slate-200/80 dark:border-slate-800/40 flex items-center justify-between">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 via-indigo-500 to-cyan-400 p-[2px] shadow-lg shadow-indigo-500/20 shrink-0">
              <div className="w-full h-full bg-white dark:bg-[#0A0F1E] rounded-[10px] flex items-center justify-center">
                <Layers className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              </div>
            </div>
            {!collapsed && (
              <div className="min-w-0">
                <h1 className="font-bold text-base text-slate-900 dark:text-white tracking-tight flex items-center gap-1.5">
                  StudioFlow
                  <span className="text-[9px] uppercase font-bold tracking-widest px-1.5 py-0.5 rounded-md bg-indigo-500/10 dark:bg-gradient-to-r dark:from-indigo-500/20 dark:to-purple-500/20 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
                    PRO
                  </span>
                </h1>
                <p className="text-[11px] text-slate-500">AI-Native Studio Ops</p>
              </div>
            )}
          </div>
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800/60 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
          >
            <ChevronLeft className={`w-4 h-4 transition-transform ${collapsed ? 'rotate-180' : ''}`} />
          </button>
        </div>

        {/* Quick Search Trigger */}
        {!collapsed && (
          <div className="px-4 pt-4 pb-2">
            <button
              onClick={() => {
                const e = new KeyboardEvent('keydown', { key: 'k', ctrlKey: true, bubbles: true });
                document.dispatchEvent(e);
              }}
              className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800/80 text-xs text-slate-500 hover:border-slate-300 dark:hover:border-slate-700 hover:text-slate-700 dark:hover:text-slate-400 transition-all group"
            >
              <Search className="w-3.5 h-3.5 shrink-0" />
              <span className="flex-1 text-left">Quick search…</span>
              <kbd className="flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[10px] font-mono text-slate-500 group-hover:text-slate-700 dark:group-hover:text-slate-400 shadow-2xs">
                <Command className="w-2.5 h-2.5" />K
              </kbd>
            </button>
          </div>
        )}

        {/* Tenant Switcher Card */}
        {!collapsed && (
          <div className="p-3.5 mx-3 my-2 rounded-xl bg-slate-100/60 dark:bg-slate-900/50 border border-slate-200/80 dark:border-slate-800/60">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-500 flex items-center gap-1">
                <Building2 className="w-3 h-3 text-slate-500" /> Workspace
              </span>
              <span
                className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                  isVows
                    ? 'bg-amber-500/10 dark:bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/20'
                    : 'bg-indigo-500/10 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20'
                }`}
              >
                {isVows ? 'Wedding & Cinema' : 'Design & Tech'}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-1 p-0.5 bg-slate-200/80 dark:bg-slate-950/80 rounded-lg">
              <button
                onClick={() => switchTenant('vows-and-frames')}
                disabled={isLoading || isVows}
                className={`text-[11px] py-1.5 px-2 rounded-md font-medium transition-all text-center ${
                  isVows
                    ? 'bg-amber-600 dark:bg-gradient-to-r dark:from-amber-600 dark:to-amber-500 text-white shadow-xs font-semibold'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/60'
                }`}
              >
                Vows & Frames
              </button>
              <button
                onClick={() => switchTenant('pixeloce')}
                disabled={isLoading || !isVows}
                className={`text-[11px] py-1.5 px-2 rounded-md font-medium transition-all text-center ${
                  !isVows
                    ? 'bg-indigo-600 dark:bg-gradient-to-r dark:from-indigo-600 dark:to-indigo-500 text-white shadow-xs font-semibold'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/60'
                }`}
              >
                Pixeloce
              </button>
            </div>
          </div>
        )}

        {/* Navigation Items */}
        <nav className={`${collapsed ? 'px-2' : 'px-3'} space-y-0.5 mt-2`}>
          {!collapsed && (
            <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400 dark:text-slate-600 px-3 py-2">
              Main Navigation
            </p>
          )}
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                title={collapsed ? item.name : undefined}
                className={`flex items-center justify-between ${
                  collapsed ? 'px-0 py-2.5 justify-center' : 'px-3.5 py-2.5'
                } rounded-xl text-[13px] font-medium transition-all group relative ${
                  isActive
                    ? 'bg-indigo-500/10 dark:bg-indigo-600/12 text-indigo-600 dark:text-indigo-300 border border-indigo-500/20'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/30'
                }`}
              >
                {isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 bg-indigo-600 dark:bg-indigo-500 rounded-r-full" />
                )}
                <div className={`flex items-center gap-3 ${collapsed ? 'justify-center' : ''}`}>
                  <Icon
                    className={`w-[18px] h-[18px] transition-colors shrink-0 ${
                      isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400 dark:text-slate-500 group-hover:text-slate-600 dark:group-hover:text-slate-300'
                    }`}
                  />
                  {!collapsed && <span>{item.name}</span>}
                </div>
                {!collapsed && item.badge && (
                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-md bg-indigo-600 dark:bg-gradient-to-r dark:from-indigo-500 dark:to-purple-500 text-white shadow-2xs">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Portals & Creator Hub */}
        {!collapsed && (
          <div className="mt-5 px-4 space-y-4">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400 dark:text-slate-600 mb-2 px-1">
                External Portals
              </p>
              <div className="space-y-1">
                <Link
                  href={`/inquire/${currentTenant.slug}`}
                  target="_blank"
                  className="flex items-center justify-between px-3 py-2 text-xs rounded-lg text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/40 transition-all"
                >
                  <span>Public Inquiry Form</span>
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </Link>
                <Link
                  href={
                    isVows
                      ? '/portal/portal-vows-ananya-siddharth-2026'
                      : '/portal/portal-pixel-nexascale-2026'
                  }
                  target="_blank"
                  className="flex items-center justify-between px-3 py-2 text-xs rounded-lg text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/40 transition-all"
                >
                  <span>Client Vault (Magic Link)</span>
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </Link>
              </div>
            </div>

            {/* Sagar's Links */}
            <div className="pt-2 border-t border-slate-200 dark:border-slate-800/40">
              <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400 dark:text-slate-600 mb-2 px-1">
                Sagar's Direct Channels
              </p>
              <div className="space-y-1">
                <a
                  href="https://sagarxded.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-3 py-1.5 text-xs rounded-lg text-amber-600 dark:text-amber-400/80 hover:text-amber-700 dark:hover:text-amber-300 hover:bg-amber-50 dark:hover:bg-amber-500/10 transition-all"
                >
                  <span className="flex items-center gap-2">
                    <Globe className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" /> Portfolio Website
                  </span>
                  <ExternalLink className="w-3 h-3 opacity-60" />
                </a>
                <a
                  href="https://instagram.com/sagarxded"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-3 py-1.5 text-xs rounded-lg text-pink-600 dark:text-pink-400/80 hover:text-pink-700 dark:hover:text-pink-300 hover:bg-pink-50 dark:hover:bg-pink-500/10 transition-all"
                >
                  <span className="flex items-center gap-2">
                    <span className="text-xs">📸</span> @sagarxded
                  </span>
                  <ExternalLink className="w-3 h-3 opacity-60" />
                </a>
                <a
                  href="https://wa.me/918240620929"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-3 py-1.5 text-xs rounded-lg text-emerald-600 dark:text-emerald-400/80 hover:text-emerald-700 dark:hover:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-500/10 transition-all"
                >
                  <span className="flex items-center gap-2">
                    <MessageCircle className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" /> WhatsApp Direct
                  </span>
                  <ExternalLink className="w-3 h-3 opacity-60" />
                </a>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* User Info & Footer */}
      <div className="p-4 border-t border-slate-200 dark:border-slate-800/40">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-600 to-indigo-500 flex items-center justify-center font-bold text-xs text-white shrink-0 shadow-xs">
              {session?.user?.name ? session.user.name.charAt(0) : 'S'}
            </div>
            {!collapsed && (
              <div className="overflow-hidden min-w-0">
                <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">{session?.user?.name || 'Sagar Dey'}</p>
                <p className="text-[10px] text-slate-500 truncate flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-emerald-500" /> {currentTenant.role}
                </p>
              </div>
            )}
          </div>
          <div className="flex items-center gap-1.5">
            <ThemeToggle className="p-1.5" />
            <button
              onClick={() => signOut({ callbackUrl: '/login' })}
              title="Sign Out"
              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors shrink-0"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}

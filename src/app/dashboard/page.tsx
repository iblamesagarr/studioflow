'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { useTenant } from '@/components/Providers';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { MetricSkeleton, CardSkeleton } from '@/components/ui/Skeleton';
import { formatCurrency, formatDate } from '@/lib/utils';
import {
  TrendingUp,
  Sparkles,
  Kanban,
  Receipt,
  ArrowRight,
  Clock,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Users,
  Bot,
  ExternalLink,
  ArrowUpRight,
  ArrowDownRight,
  Activity,
  Zap,
  Target,
  BarChart3,
  Calendar,
  Star,
  DollarSign,
} from 'lucide-react';

export default function DashboardOverviewPage() {
  const { currentTenant } = useTenant();
  const [inquiries, setInquiries] = useState<any[]>([]);
  const [bookings, setBookings] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [auditLogs, setAuditLogs] = useState<any[]>([]);

  useEffect(() => {
    async function loadData() {
      try {
        setIsLoading(true);
        const [inqRes, bookRes, auditRes] = await Promise.all([
          fetch('/api/inquiries'),
          fetch('/api/bookings'),
          fetch('/api/audit-log').catch(() => ({ json: async () => ({ success: false }) })),
        ]);
        const inqData = await inqRes.json();
        const bookData = await bookRes.json();
        const auditData = await auditRes.json();

        if (inqData.success) setInquiries(inqData.data);
        if (bookData.success) setBookings(bookData.data);
        if (auditData.success) setAuditLogs(auditData.data?.slice(0, 8) || []);
      } catch (err) {
        console.error('Failed to load dashboard data', err);
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, [currentTenant.id]);

  // Derived financial metrics
  const totalPipelineRevenue = bookings.reduce((sum, b) => sum + (b.totalAmount || 0), 0);
  const paidInvoices = bookings
    .flatMap((b) => b.invoices || [])
    .filter((inv) => inv.status === 'PAID');
  const totalPaidRevenue = paidInvoices.reduce((sum, inv) => sum + (inv.totalAmount || 0), 0);
  const pendingInvoices = bookings
    .flatMap((b) => b.invoices || [])
    .filter((inv) => inv.status === 'PENDING');
  const totalPendingRevenue = pendingInvoices.reduce((sum, inv) => sum + (inv.totalAmount || 0), 0);

  const newInquiriesCount = inquiries.filter((i) => i.status === 'NEW' || i.status === 'QUOTED').length;
  const activeBookingsCount = bookings.filter((b) => b.status === 'CONFIRMED' || b.status === 'IN_PROGRESS').length;
  const deliveredCount = bookings.filter((b) => b.status === 'DELIVERED').length;
  const totalClients = new Set([
    ...inquiries.map((i) => i.client?.id),
    ...bookings.map((b) => b.client?.id),
  ].filter(Boolean)).size;

  // Conversion rate
  const convertedCount = inquiries.filter((i) => i.status === 'CONVERTED').length;
  const conversionRate = inquiries.length > 0 ? Math.round((convertedCount / inquiries.length) * 100) : 0;

  const metricCards = [
    {
      label: 'Revenue Collected',
      value: totalPaidRevenue,
      prefix: '₹',
      formatFn: (v: number) => v >= 100000 ? `${(v / 100000).toFixed(1)}L` : v.toLocaleString('en-IN'),
      icon: DollarSign,
      accent: 'emerald',
      subtext: `${paidInvoices.length} invoices reconciled`,
      trend: '+12.5%',
      trendUp: true,
    },
    {
      label: 'Pending Receivables',
      value: totalPendingRevenue,
      prefix: '₹',
      formatFn: (v: number) => v >= 100000 ? `${(v / 100000).toFixed(1)}L` : v.toLocaleString('en-IN'),
      icon: Clock,
      accent: 'amber',
      subtext: `${pendingInvoices.length} invoices outstanding`,
      trend: `${pendingInvoices.length} active`,
      trendUp: false,
    },
    {
      label: 'Active Bookings',
      value: activeBookingsCount,
      icon: Kanban,
      accent: 'indigo',
      subtext: `Pipeline: ${formatCurrency(totalPipelineRevenue)}`,
      trend: `${deliveredCount} delivered`,
      trendUp: true,
    },
    {
      label: 'AI Triage Queue',
      value: newInquiriesCount,
      icon: Sparkles,
      accent: 'purple',
      subtext: `${conversionRate}% conversion rate`,
      trend: `${inquiries.length} total leads`,
      trendUp: true,
    },
  ];

  const accentMap: Record<string, { bg: string; border: string; text: string; iconBg: string; glow: string }> = {
    emerald: { bg: 'from-emerald-500/8', border: 'border-emerald-500/15', text: 'text-emerald-400', iconBg: 'bg-emerald-500/12', glow: 'shadow-emerald-500/5' },
    amber: { bg: 'from-amber-500/8', border: 'border-amber-500/15', text: 'text-amber-400', iconBg: 'bg-amber-500/12', glow: 'shadow-amber-500/5' },
    indigo: { bg: 'from-indigo-500/8', border: 'border-indigo-500/15', text: 'text-indigo-400', iconBg: 'bg-indigo-500/12', glow: 'shadow-indigo-500/5' },
    purple: { bg: 'from-purple-500/8', border: 'border-purple-500/15', text: 'text-purple-400', iconBg: 'bg-purple-500/12', glow: 'shadow-purple-500/5' },
  };

  // Mini bar chart data (booking amounts as percentage of max)
  const chartData = bookings.slice(0, 7).map((b) => ({
    label: b.client?.name?.split(' ')[0] || '?',
    value: b.totalAmount || 0,
  }));
  const maxChartValue = Math.max(...chartData.map((d) => d.value), 1);

  return (
    <div className="flex-1 flex flex-col min-w-0">
      <Header
        title="Executive Overview"
        subtitle={`Real-time operational metrics & AI pipeline for ${currentTenant.name}`}
        action={
          <Link
            href="/dashboard/inquiries"
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition-all shadow-lg shadow-indigo-500/20 flex items-center gap-2"
          >
            <Sparkles className="w-3.5 h-3.5" /> AI Triage Inbox
            {newInquiriesCount > 0 && (
              <span className="px-1.5 py-0.5 bg-white/20 rounded-md text-[10px] font-bold">{newInquiriesCount}</span>
            )}
          </Link>
        }
      />

      <main className="p-6 lg:p-8 space-y-7 max-w-7xl">
        {/* ═══ METRICS GRID ═══ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {isLoading
            ? Array.from({ length: 4 }).map((_, i) => <MetricSkeleton key={i} />)
            : metricCards.map((card) => {
                const colors = accentMap[card.accent];
                const Icon = card.icon;
                return (
                  <div
                    key={card.label}
                    className={`glass-panel glass-panel-hover p-5 rounded-2xl border ${colors.border} bg-gradient-to-br ${colors.bg} to-transparent relative overflow-hidden group`}
                  >
                    {/* Background decoration */}
                    <div className={`absolute top-0 right-0 w-32 h-32 ${colors.iconBg} rounded-full blur-3xl opacity-40 group-hover:opacity-60 transition-opacity`} />

                    <div className="relative">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">{card.label}</span>
                        <div className={`p-2 rounded-xl ${colors.iconBg} ${colors.text}`}>
                          <Icon className="w-4 h-4" />
                        </div>
                      </div>
                      <p className="text-[28px] font-extrabold text-white tracking-tight leading-none mb-1">
                        <AnimatedCounter
                          value={card.value}
                          prefix={card.prefix || ''}
                          formatFn={card.formatFn}
                          duration={1400}
                        />
                      </p>
                      <div className="flex items-center justify-between mt-2">
                        <p className="text-[11px] text-slate-500 font-medium">{card.subtext}</p>
                        <span className={`text-[10px] font-semibold flex items-center gap-0.5 ${
                          card.trendUp ? 'text-emerald-400' : 'text-amber-400'
                        }`}>
                          {card.trendUp ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                          {card.trend}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
        </div>

        {/* ═══ TWO-COLUMN: ANALYTICS + ACTIVITY ═══ */}
        <div className="grid lg:grid-cols-5 gap-6">
          {/* Mini Revenue Chart */}
          <div className="lg:col-span-3 glass-panel rounded-2xl border border-slate-800/60 overflow-hidden">
            <div className="p-5 border-b border-slate-800/40 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 rounded-lg bg-indigo-500/12">
                  <BarChart3 className="w-4 h-4 text-indigo-400" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-white">Revenue by Booking</h3>
                  <p className="text-[11px] text-slate-500">Contract value distribution</p>
                </div>
              </div>
              <Link
                href="/dashboard/bookings"
                className="text-[11px] text-indigo-400 hover:text-indigo-300 flex items-center gap-1 font-medium"
              >
                View all <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="p-5">
              {chartData.length > 0 ? (
                <div className="flex items-end gap-3 h-[160px]">
                  {chartData.map((d, i) => {
                    const heightPct = Math.max((d.value / maxChartValue) * 100, 8);
                    return (
                      <div key={i} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                        <div className="text-[10px] text-slate-500 font-mono opacity-0 group-hover:opacity-100 transition-opacity">
                          {formatCurrency(d.value)}
                        </div>
                        <div
                          className="chart-bar w-full rounded-t-lg bg-gradient-to-t from-indigo-600/60 to-indigo-400/40 border border-indigo-500/20 group-hover:from-indigo-500/80 group-hover:to-indigo-400/60 transition-colors cursor-pointer"
                          style={{
                            height: `${heightPct}%`,
                            animationDelay: `${i * 0.08}s`,
                          }}
                        />
                        <span className="text-[10px] text-slate-500 truncate max-w-full">{d.label}</span>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="h-[160px] flex items-center justify-center text-xs text-slate-500">
                  No booking data available
                </div>
              )}
            </div>

            {/* Quick Stats Row */}
            <div className="px-5 pb-5">
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800/40 text-center">
                  <p className="text-lg font-bold text-white">
                    <AnimatedCounter value={totalClients} />
                  </p>
                  <p className="text-[10px] text-slate-500 font-medium">Total Clients</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800/40 text-center">
                  <p className="text-lg font-bold text-white">
                    <AnimatedCounter value={conversionRate} suffix="%" />
                  </p>
                  <p className="text-[10px] text-slate-500 font-medium">Conversion Rate</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800/40 text-center">
                  <p className="text-lg font-bold text-white">
                    <AnimatedCounter value={deliveredCount} />
                  </p>
                  <p className="text-[10px] text-slate-500 font-medium">Delivered</p>
                </div>
              </div>
            </div>
          </div>

          {/* Activity Timeline */}
          <div className="lg:col-span-2 glass-panel rounded-2xl border border-slate-800/60 overflow-hidden flex flex-col">
            <div className="p-5 border-b border-slate-800/40 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 rounded-lg bg-emerald-500/12">
                  <Activity className="w-4 h-4 text-emerald-400" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-white">Activity Feed</h3>
                  <p className="text-[11px] text-slate-500">Real-time operations log</p>
                </div>
              </div>
              <span className="text-[9px] font-bold px-2 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full status-dot" />
                LIVE
              </span>
            </div>
            <div className="p-4 flex-1 overflow-y-auto max-h-[400px] space-y-1">
              {auditLogs.length > 0 ? (
                auditLogs.map((log, i) => (
                  <div
                    key={log.id || i}
                    className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-800/20 transition-colors group"
                  >
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5 ${
                      log.action?.includes('CREATE') ? 'bg-emerald-500/12 text-emerald-400' :
                      log.action?.includes('AI') ? 'bg-indigo-500/12 text-indigo-400' :
                      log.action?.includes('PAY') ? 'bg-amber-500/12 text-amber-400' :
                      'bg-slate-800 text-slate-400'
                    }`}>
                      {log.action?.includes('CREATE') ? <Zap className="w-3.5 h-3.5" /> :
                       log.action?.includes('AI') ? <Bot className="w-3.5 h-3.5" /> :
                       log.action?.includes('PAY') ? <Receipt className="w-3.5 h-3.5" /> :
                       <Activity className="w-3.5 h-3.5" />}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] text-slate-300 font-medium truncate">
                        {log.action?.replace(/_/g, ' ')?.toLowerCase()?.replace(/^\w/, (c: string) => c.toUpperCase()) || 'System event'}
                      </p>
                      <p className="text-[10px] text-slate-500 mt-0.5">
                        {log.performedBy || 'system'} · {log.createdAt ? formatDate(log.createdAt) : 'just now'}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <>
                  {/* Synthetic activity items when no audit logs */}
                  {inquiries.slice(0, 3).map((inq, i) => (
                    <div key={`inq-${i}`} className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-800/20 transition-colors">
                      <div className="w-7 h-7 rounded-lg bg-indigo-500/12 flex items-center justify-center shrink-0 mt-0.5">
                        <Bot className="w-3.5 h-3.5 text-indigo-400" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] text-slate-300 font-medium truncate">
                          AI triaged lead from {inq.client?.name || 'client'}
                        </p>
                        <p className="text-[10px] text-slate-500 mt-0.5">
                          P{inq.aiPriority || 2} priority · {formatDate(inq.createdAt)}
                        </p>
                      </div>
                    </div>
                  ))}
                  {bookings.slice(0, 3).map((b, i) => (
                    <div key={`book-${i}`} className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-800/20 transition-colors">
                      <div className="w-7 h-7 rounded-lg bg-emerald-500/12 flex items-center justify-center shrink-0 mt-0.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] text-slate-300 font-medium truncate">
                          Booking: {b.title}
                        </p>
                        <p className="text-[10px] text-slate-500 mt-0.5">
                          {b.status?.replace('_', ' ')} · {formatCurrency(b.totalAmount)}
                        </p>
                      </div>
                    </div>
                  ))}
                  {inquiries.length === 0 && bookings.length === 0 && (
                    <div className="text-center py-8 text-xs text-slate-500">
                      No activity yet
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>

        {/* ═══ BOTTOM GRID: LEADS + PIPELINE ═══ */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Recent AI Triaged Inquiries */}
          <div className="glass-panel rounded-2xl border border-slate-800/60 overflow-hidden flex flex-col">
            <div className="p-5 border-b border-slate-800/40 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 rounded-lg bg-purple-500/12">
                  <Sparkles className="w-4 h-4 text-purple-400" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-white">AI Triaged Leads</h3>
                  <p className="text-[11px] text-slate-500">Latest scored inquiries</p>
                </div>
              </div>
              <Link
                href="/dashboard/inquiries"
                className="text-[11px] text-indigo-400 hover:text-indigo-300 flex items-center gap-1 font-medium"
              >
                View all ({inquiries.length}) <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            <div className="p-4 divide-y divide-slate-800/30 flex-1">
              {inquiries.slice(0, 4).map((inquiry) => (
                <div key={inquiry.id} className="py-3.5 first:pt-0 last:pb-0 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-[13px] text-white flex items-center gap-2">
                      {inquiry.client.name}
                      <span
                        className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                          inquiry.aiPriority === 1
                            ? 'bg-rose-500/15 text-rose-400 border border-rose-500/20'
                            : inquiry.aiPriority === 2
                            ? 'bg-amber-500/15 text-amber-400 border border-amber-500/20'
                            : 'bg-slate-800 text-slate-400 border border-slate-700'
                        }`}
                      >
                        P{inquiry.aiPriority || 3}
                      </span>
                    </span>
                    <span className="text-[10px] text-slate-600 font-mono">{formatDate(inquiry.createdAt)}</span>
                  </div>

                  <p className="text-[11px] text-slate-400 line-clamp-2 bg-slate-900/40 p-2.5 rounded-xl border border-slate-800/40">
                    {inquiry.aiSummary || inquiry.message}
                  </p>

                  <div className="flex items-center justify-between text-[10px] text-slate-500">
                    <span>Via <strong className="text-slate-400 capitalize">{inquiry.source}</strong></span>
                    {inquiry.estimatedBudget && (
                      <span className="text-emerald-400 font-bold">
                        Est: {formatCurrency(inquiry.estimatedBudget)}
                      </span>
                    )}
                  </div>
                </div>
              ))}

              {inquiries.length === 0 && !isLoading && (
                <div className="text-center py-10 text-xs text-slate-500">
                  No inquiries yet. Submit one via the public form.
                </div>
              )}
            </div>
          </div>

          {/* Active Booking Pipeline Status */}
          <div className="glass-panel rounded-2xl border border-slate-800/60 overflow-hidden flex flex-col">
            <div className="p-5 border-b border-slate-800/40 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 rounded-lg bg-emerald-500/12">
                  <Kanban className="w-4 h-4 text-emerald-400" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-white">Active Pipeline</h3>
                  <p className="text-[11px] text-slate-500">Booking status tracker</p>
                </div>
              </div>
              <Link
                href="/dashboard/bookings"
                className="text-[11px] text-indigo-400 hover:text-indigo-300 flex items-center gap-1 font-medium"
              >
                Kanban Board <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            <div className="p-4 divide-y divide-slate-800/30 flex-1">
              {bookings.slice(0, 4).map((booking) => (
                <div key={booking.id} className="py-3.5 first:pt-0 last:pb-0 space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-[13px] text-white">{booking.title}</h4>
                      <p className="text-[11px] text-slate-500">{booking.client.name}</p>
                    </div>
                    <span
                      className={`text-[9px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider ${
                        booking.status === 'CONFIRMED'
                          ? 'bg-blue-500/12 text-blue-400 border border-blue-500/20'
                          : booking.status === 'IN_PROGRESS'
                          ? 'bg-amber-500/12 text-amber-400 border border-amber-500/20'
                          : 'bg-emerald-500/12 text-emerald-400 border border-emerald-500/20'
                      }`}
                    >
                      {booking.status.replace('_', ' ')}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-[10px] text-slate-500 pt-0.5">
                    <span>
                      {booking.deliverables?.length || 0} deliverables · {booking.invoices?.length || 0} invoices
                    </span>
                    <span className="font-bold text-emerald-400">{formatCurrency(booking.totalAmount)}</span>
                  </div>
                </div>
              ))}

              {bookings.length === 0 && !isLoading && (
                <div className="text-center py-10 text-xs text-slate-500">
                  No active bookings. Convert a lead to start.
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

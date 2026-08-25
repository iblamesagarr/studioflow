'use client';

import React, { useEffect, useState, useMemo } from 'react';
import { Header } from '@/components/layout/Header';
import { useTenant } from '@/components/Providers';
import { useToast } from '@/components/ui/Toast';
import { MetricSkeleton, CardSkeleton } from '@/components/ui/Skeleton';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { formatCurrency, formatDate } from '@/lib/utils';
import {
  Users,
  Search,
  Mail,
  Phone,
  Calendar,
  DollarSign,
  Sparkles,
  Kanban,
  ArrowUpRight,
  Star,
  SortAsc,
  Filter,
  UserCircle2,
  TrendingUp,
  Activity,
  ChevronRight,
} from 'lucide-react';

interface ClientRecord {
  id: string;
  name: string;
  email: string;
  phone?: string;
  createdAt: string;
  inquiries: number;
  bookings: number;
  totalRevenue: number;
  lastActivity: string;
  status: 'active' | 'prospect' | 'inactive';
}

export default function ClientDirectoryPage() {
  const { currentTenant } = useTenant();
  const { addToast } = useToast();
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'name' | 'revenue' | 'recent'>('recent');
  const [clients, setClients] = useState<ClientRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedClient, setSelectedClient] = useState<ClientRecord | null>(null);

  useEffect(() => {
    async function loadClients() {
      try {
        setIsLoading(true);
        const [inqRes, bookRes] = await Promise.all([
          fetch('/api/inquiries'),
          fetch('/api/bookings'),
        ]);
        const inqData = await inqRes.json();
        const bookData = await bookRes.json();

        // Build client map from inquiries + bookings
        const clientMap = new Map<string, ClientRecord>();

        if (inqData.success) {
          inqData.data.forEach((inq: any) => {
            const c = inq.client;
            if (!c) return;
            if (!clientMap.has(c.id)) {
              clientMap.set(c.id, {
                id: c.id,
                name: c.name,
                email: c.email,
                phone: c.phone,
                createdAt: c.createdAt || inq.createdAt,
                inquiries: 0,
                bookings: 0,
                totalRevenue: 0,
                lastActivity: inq.createdAt,
                status: 'prospect',
              });
            }
            const record = clientMap.get(c.id)!;
            record.inquiries++;
            if (new Date(inq.createdAt) > new Date(record.lastActivity)) {
              record.lastActivity = inq.createdAt;
            }
          });
        }

        if (bookData.success) {
          bookData.data.forEach((book: any) => {
            const c = book.client;
            if (!c) return;
            if (!clientMap.has(c.id)) {
              clientMap.set(c.id, {
                id: c.id,
                name: c.name,
                email: c.email,
                phone: c.phone,
                createdAt: c.createdAt || book.createdAt,
                inquiries: 0,
                bookings: 0,
                totalRevenue: 0,
                lastActivity: book.createdAt,
                status: 'active',
              });
            }
            const record = clientMap.get(c.id)!;
            record.bookings++;
            record.totalRevenue += book.totalAmount || 0;
            record.status = 'active';
            if (new Date(book.createdAt) > new Date(record.lastActivity)) {
              record.lastActivity = book.createdAt;
            }
          });
        }

        setClients(Array.from(clientMap.values()));
      } catch (err) {
        console.error('Failed to load clients', err);
        addToast({ type: 'error', title: 'Failed to load client directory' });
      } finally {
        setIsLoading(false);
      }
    }
    loadClients();
  }, [currentTenant.id]);

  const filtered = useMemo(() => {
    let result = clients.filter(
      (c) =>
        c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.email.toLowerCase().includes(searchQuery.toLowerCase())
    );

    switch (sortBy) {
      case 'name':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'revenue':
        result.sort((a, b) => b.totalRevenue - a.totalRevenue);
        break;
      case 'recent':
        result.sort((a, b) => new Date(b.lastActivity).getTime() - new Date(a.lastActivity).getTime());
        break;
    }
    return result;
  }, [clients, searchQuery, sortBy]);

  const totalRevenue = clients.reduce((s, c) => s + c.totalRevenue, 0);
  const activeCount = clients.filter((c) => c.status === 'active').length;
  const avgRevenue = clients.length > 0 ? Math.round(totalRevenue / clients.length) : 0;

  const statusColors: Record<string, string> = {
    active: 'bg-emerald-500/12 text-emerald-400 border-emerald-500/20',
    prospect: 'bg-amber-500/12 text-amber-400 border-amber-500/20',
    inactive: 'bg-slate-800/50 text-slate-500 border-slate-700/50',
  };

  return (
    <div className="flex-1 flex flex-col min-w-0">
      <Header
        title="Client Directory"
        subtitle="Unified CRM view — all clients across inquiries and bookings"
      />

      <main className="p-6 lg:p-8 space-y-6 max-w-7xl">
        {/* KPI Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="glass-panel p-4 rounded-xl border border-slate-800/50 flex items-center gap-3">
            <div className="p-2 rounded-xl bg-indigo-500/12">
              <Users className="w-4 h-4 text-indigo-400" />
            </div>
            <div>
              <p className="text-xl font-bold text-white"><AnimatedCounter value={clients.length} /></p>
              <p className="text-[10px] text-slate-500 font-medium">Total Clients</p>
            </div>
          </div>
          <div className="glass-panel p-4 rounded-xl border border-slate-800/50 flex items-center gap-3">
            <div className="p-2 rounded-xl bg-emerald-500/12">
              <Activity className="w-4 h-4 text-emerald-400" />
            </div>
            <div>
              <p className="text-xl font-bold text-white"><AnimatedCounter value={activeCount} /></p>
              <p className="text-[10px] text-slate-500 font-medium">Active Clients</p>
            </div>
          </div>
          <div className="glass-panel p-4 rounded-xl border border-slate-800/50 flex items-center gap-3">
            <div className="p-2 rounded-xl bg-amber-500/12">
              <DollarSign className="w-4 h-4 text-amber-400" />
            </div>
            <div>
              <p className="text-xl font-bold text-white"><AnimatedCounter value={totalRevenue} prefix="₹" formatFn={(v) => v >= 100000 ? `${(v / 100000).toFixed(1)}L` : v.toLocaleString('en-IN')} /></p>
              <p className="text-[10px] text-slate-500 font-medium">Total Revenue</p>
            </div>
          </div>
          <div className="glass-panel p-4 rounded-xl border border-slate-800/50 flex items-center gap-3">
            <div className="p-2 rounded-xl bg-purple-500/12">
              <TrendingUp className="w-4 h-4 text-purple-400" />
            </div>
            <div>
              <p className="text-xl font-bold text-white"><AnimatedCounter value={avgRevenue} prefix="₹" formatFn={(v) => v >= 100000 ? `${(v / 100000).toFixed(1)}L` : v.toLocaleString('en-IN')} /></p>
              <p className="text-[10px] text-slate-500 font-medium">Avg Revenue/Client</p>
            </div>
          </div>
        </div>

        {/* Search + Sort Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 flex-1 max-w-md">
            <div className="flex-1 flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-800/60 focus-within:border-indigo-500/40 transition-colors">
              <Search className="w-4 h-4 text-slate-500 shrink-0" />
              <input
                type="text"
                placeholder="Search clients by name or email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 bg-transparent text-xs text-white placeholder-slate-500 focus:outline-none"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="text-slate-500 hover:text-slate-300 text-xs">✕</button>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[10px] text-slate-500 font-medium uppercase tracking-wider">Sort:</span>
            {(['recent', 'name', 'revenue'] as const).map((s) => (
              <button
                key={s}
                onClick={() => setSortBy(s)}
                className={`text-[11px] px-3 py-1.5 rounded-lg font-medium transition-all ${
                  sortBy === s
                    ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/30'
                    : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800/40'
                }`}
              >
                {s === 'recent' ? 'Recent' : s === 'name' ? 'Name' : 'Revenue'}
              </button>
            ))}
          </div>
        </div>

        {/* Client Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {isLoading
            ? Array.from({ length: 6 }).map((_, i) => <CardSkeleton key={i} />)
            : filtered.map((client) => (
                <div
                  key={client.id}
                  className="glass-panel glass-panel-hover p-5 rounded-2xl border border-slate-800/50 space-y-4 cursor-pointer group"
                  onClick={() => setSelectedClient(selectedClient?.id === client.id ? null : client)}
                >
                  {/* Client header */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white font-bold text-sm shrink-0 shadow-md shadow-indigo-500/20">
                        {client.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-bold text-sm text-white truncate group-hover:text-indigo-300 transition-colors">{client.name}</h3>
                        <p className="text-[11px] text-slate-500 truncate">{client.email}</p>
                      </div>
                    </div>
                    <span className={`text-[9px] font-bold px-2 py-1 rounded-full border capitalize ${statusColors[client.status]}`}>
                      {client.status}
                    </span>
                  </div>

                  {/* Stats grid */}
                  <div className="grid grid-cols-3 gap-2">
                    <div className="text-center p-2 rounded-lg bg-slate-900/50">
                      <p className="text-sm font-bold text-white">{client.inquiries}</p>
                      <p className="text-[9px] text-slate-500 font-medium">Inquiries</p>
                    </div>
                    <div className="text-center p-2 rounded-lg bg-slate-900/50">
                      <p className="text-sm font-bold text-white">{client.bookings}</p>
                      <p className="text-[9px] text-slate-500 font-medium">Bookings</p>
                    </div>
                    <div className="text-center p-2 rounded-lg bg-slate-900/50">
                      <p className="text-sm font-bold text-emerald-400">{formatCurrency(client.totalRevenue)}</p>
                      <p className="text-[9px] text-slate-500 font-medium">Revenue</p>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-2 border-t border-slate-800/40 text-[10px] text-slate-500">
                    <div className="flex items-center gap-3">
                      {client.phone && (
                        <span className="flex items-center gap-1">
                          <Phone className="w-3 h-3" /> {client.phone}
                        </span>
                      )}
                    </div>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> {formatDate(client.lastActivity)}
                    </span>
                  </div>

                  {/* Expanded detail */}
                  {selectedClient?.id === client.id && (
                    <div className="pt-3 border-t border-slate-800/40 space-y-2 animate-in slide-in-from-top-2">
                      <div className="grid grid-cols-2 gap-2 text-[11px]">
                        <div className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-800/40">
                          <p className="text-slate-500 font-medium">First Contact</p>
                          <p className="text-white font-semibold">{formatDate(client.createdAt)}</p>
                        </div>
                        <div className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-800/40">
                          <p className="text-slate-500 font-medium">Last Activity</p>
                          <p className="text-white font-semibold">{formatDate(client.lastActivity)}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
        </div>

        {filtered.length === 0 && !isLoading && (
          <div className="glass-panel text-center py-16 rounded-2xl border border-slate-800/50 space-y-3">
            <UserCircle2 className="w-10 h-10 text-slate-600 mx-auto" />
            <h4 className="font-bold text-sm text-slate-300">
              {searchQuery ? `No clients matching "${searchQuery}"` : 'No clients found'}
            </h4>
            <p className="text-xs text-slate-500">Clients will appear here as inquiries and bookings are created.</p>
          </div>
        )}
      </main>
    </div>
  );
}

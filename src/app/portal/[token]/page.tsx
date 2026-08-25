'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { PaymentSimModal } from '@/components/modals/PaymentSimModal';
import { formatCurrency, formatDate, formatFileSize } from '@/lib/utils';
import { ChatbotWidget } from '@/components/widgets/ChatbotWidget';
import { WhatsAppButton, WhatsAppInlineCTA } from '@/components/widgets/WhatsAppButton';
import { SocialBar } from '@/components/widgets/SocialBar';
import { ThemeToggle } from '@/components/theme/ThemeToggle';
import {
  Layers,
  Package,
  Receipt,
  Download,
  CheckCircle2,
  Clock,
  ShieldCheck,
  CreditCard,
  Sparkles,
  FileVideo,
  FileCode,
  FileText,
  AlertCircle,
  Loader2,
  ArrowRight,
  Camera,
  Code2,
  Globe,
} from 'lucide-react';

export default function ClientPortalPage() {
  const params = useParams();
  const token = params.token as string;

  const [portalData, setPortalData] = useState<any | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Payment simulator modal
  const [paymentModalInvoice, setPaymentModalInvoice] = useState<any | null>(null);

  const loadPortal = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const res = await fetch(`/api/client-portal/${token}`);
      const data = await res.json();
      if (!res.ok || !data.success) {
        setError(data.error?.message || 'Failed to load client portal.');
      } else {
        setPortalData(data.data);
      }
    } catch (err) {
      setError('Network error while connecting to client portal.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      loadPortal();
    }
  }, [token]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#060a13] flex items-center justify-center text-slate-400">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 via-indigo-500 to-cyan-400 p-[2px] shadow-2xl shadow-indigo-500/20 animate-pulse">
            <div className="w-full h-full bg-[#060a13] rounded-[14px] flex items-center justify-center">
              <Loader2 className="w-6 h-6 text-indigo-400 animate-spin" />
            </div>
          </div>
          <div className="text-center space-y-1">
            <p className="text-sm font-semibold text-white">Unlocking Secure Vault</p>
            <p className="text-[11px] text-slate-500 font-mono">Authenticating magic token...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !portalData) {
    return (
      <div className="min-h-screen bg-[#060a13] flex items-center justify-center p-6 text-slate-100">
        <div className="glass-panel p-8 sm:p-10 rounded-3xl max-w-md w-full text-center space-y-5 border border-rose-500/20 shadow-2xl">
          <div className="w-14 h-14 rounded-2xl bg-rose-500/10 text-rose-400 flex items-center justify-center mx-auto border border-rose-500/20">
            <AlertCircle className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">Access Link Invalid or Expired</h2>
            <p className="text-xs text-slate-400 mt-1">{error}</p>
          </div>
          <Link
            href="/"
            className="inline-block px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-indigo-500/20"
          >
            Return to StudioFlow
          </Link>
        </div>
      </div>
    );
  }

  const { client, business, bookings } = portalData;
  const isVows = business.slug === 'vows-and-frames';

  const accentFrom = isVows ? 'from-amber-500' : 'from-indigo-500';
  const accentTo = isVows ? 'to-amber-600' : 'to-indigo-600';
  const accentText = isVows ? 'text-amber-400' : 'text-indigo-400';
  const accentBorder = isVows ? 'border-amber-500/20' : 'border-indigo-500/20';
  const accentBg = isVows ? 'bg-amber-600' : 'bg-indigo-600';

  return (
    <div className="min-h-screen bg-[#060a13] text-slate-100 flex flex-col justify-between selection:bg-indigo-500/30 selection:text-white relative">
      {/* Ambient background glow */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className={`absolute -top-[15%] -right-[10%] w-[55vw] h-[55vw] max-w-[750px] max-h-[750px] rounded-full opacity-[0.06] blur-[100px] ${isVows ? 'bg-amber-500' : 'bg-indigo-500'}`} />
        <div className="absolute bottom-[10%] -left-[10%] w-[45vw] h-[45vw] max-w-[600px] max-h-[600px] rounded-full opacity-[0.04] bg-cyan-500 blur-[80px]" />
      </div>

      {/* Portal Top Bar */}
      <header className="border-b border-slate-800/40 bg-[#0A0F1E]/80 backdrop-blur-xl px-6 lg:px-12 py-4 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${accentFrom} ${accentTo} flex items-center justify-center text-white font-bold text-xs shadow-lg shadow-black/40`}>
            {isVows ? <Camera className="w-4 h-4" /> : <Code2 className="w-4 h-4" />}
          </div>
          <div>
            <span className="font-bold text-sm text-white tracking-tight block">{business.name}</span>
            <span className="text-[10px] text-slate-500 font-medium">Private Client Vault · by Sagar Dey</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <SocialBar businessSlug={business.slug} />
          </div>
          <ThemeToggle />
          <div className="flex items-center gap-2">
            <span className="text-[11px] text-slate-500 hidden md:inline">Client:</span>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-900/80 border border-slate-800 text-slate-200 shadow-sm">
              {client.name}
            </span>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-6xl mx-auto w-full px-6 py-10 space-y-8 relative z-10">
        {/* Welcome Banner */}
        <div className="glass-panel p-7 sm:p-9 rounded-3xl border border-slate-800/60 relative overflow-hidden space-y-4 shadow-xl">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-slate-400">
                End-to-End Encrypted Client Vault
              </span>
            </div>
            <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${accentBorder} ${accentText} bg-slate-950/60`}>
              Token-Protected
            </span>
          </div>
          <div className="space-y-1.5">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Welcome, {client.name}
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 max-w-2xl leading-relaxed">
              Your direct portal for 4K video masters, high-res photo archives, active project milestones, and GST-compliant invoices.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap gap-4 items-center justify-between border-t border-slate-800/40 text-[11px] text-slate-500">
            <div className="flex items-center gap-4">
              <span>Studio: <strong className="text-slate-300">{business.name}</strong></span>
              <span>•</span>
              <span>Contact: <strong className="text-slate-300">+91 82406 20929</strong></span>
            </div>
            <a
              href="https://sagarxded.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white flex items-center gap-1 transition-colors font-medium text-slate-400"
            >
              <Globe className="w-3 h-3" /> View Sagar's Portfolio
            </a>
          </div>
        </div>

        {/* Bookings & Deliverables */}
        <div className="space-y-8">
          {bookings.map((booking: any) => (
            <div key={booking.id} className="space-y-6">
              {/* Milestone Tracker Card */}
              <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800/60 space-y-6 shadow-xl">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <span className={`text-[10px] font-bold uppercase tracking-wider ${accentText}`}>
                      Active Production Scope
                    </span>
                    <h2 className="text-xl font-bold text-white mt-0.5 tracking-tight">{booking.title}</h2>
                    <p className="text-xs text-slate-400 mt-1">
                      Type: <strong className="text-slate-300">{booking.eventType}</strong> · Event Date:{' '}
                      <strong className="text-slate-300">{formatDate(booking.eventDate)}</strong>
                    </p>
                  </div>

                  <span
                    className={`text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-wider ${
                      booking.status === 'DELIVERED'
                        ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20'
                        : booking.status === 'IN_PROGRESS'
                        ? 'bg-amber-500/15 text-amber-400 border border-amber-500/20'
                        : 'bg-blue-500/15 text-blue-400 border border-blue-500/20'
                    }`}
                  >
                    {booking.status.replace('_', ' ')}
                  </span>
                </div>

                {/* Visual Pipeline Progress */}
                <div className="grid grid-cols-3 gap-2.5 pt-1">
                  {[
                    { id: 'CONFIRMED', label: '1. Confirmed', desc: 'Contract locked', done: true },
                    { id: 'IN_PROGRESS', label: '2. In Production', desc: 'Shooting & Editing', done: booking.status === 'IN_PROGRESS' || booking.status === 'DELIVERED' },
                    { id: 'DELIVERED', label: '3. Master Vaulted', desc: 'Ready for download', done: booking.status === 'DELIVERED' },
                  ].map((step) => (
                    <div
                      key={step.id}
                      className={`p-3.5 rounded-2xl border text-center transition-all ${
                        step.done
                          ? 'bg-emerald-500/8 border-emerald-500/25 text-emerald-300 shadow-sm'
                          : 'bg-slate-950/40 border-slate-800/60 text-slate-500'
                      }`}
                    >
                      <p className="text-xs font-bold leading-tight">{step.label}</p>
                      <p className="text-[10px] text-slate-500 mt-0.5 hidden sm:block">{step.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Deliverables Vault Section */}
              <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800/60 space-y-5 shadow-xl">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-indigo-500/12 text-indigo-400">
                      <Package className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-base text-white tracking-tight">Deliverables & Master Files</h3>
                      <p className="text-xs text-slate-500">Expiring AWS S3 presigned vault links</p>
                    </div>
                  </div>
                  <span className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-full bg-slate-900/80 border border-slate-800 text-slate-300">
                    {booking.deliverables?.length || 0} Assets
                  </span>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  {booking.deliverables?.map((del: any) => (
                    <div
                      key={del.id}
                      className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800/70 flex items-center justify-between gap-3 hover:border-slate-700 transition-all group"
                    >
                      <div className="flex items-center gap-3 overflow-hidden">
                        <div className="p-2.5 rounded-xl bg-slate-950 text-indigo-400 border border-slate-800/80 shrink-0 group-hover:text-indigo-300 transition-colors">
                          <FileVideo className="w-5 h-5" />
                        </div>
                        <div className="overflow-hidden">
                          <p className="text-xs font-bold text-white truncate group-hover:text-indigo-200 transition-colors">{del.title}</p>
                          <p className="text-[10px] text-slate-500 font-mono">
                            {formatFileSize(del.fileSizeBytes)} · S3 Verified
                          </p>
                        </div>
                      </div>

                      {del.downloadUrl ? (
                        <a
                          href={del.downloadUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shrink-0 shadow-md shadow-indigo-500/20"
                        >
                          <Download className="w-3.5 h-3.5" /> Download
                        </a>
                      ) : (
                        <span className="text-[10px] text-amber-400 font-semibold px-2.5 py-1 rounded-lg bg-amber-500/10 border border-amber-500/20 shrink-0">
                          In Post-Prod
                        </span>
                      )}
                    </div>
                  ))}

                  {booking.deliverables?.length === 0 && (
                    <div className="col-span-2 text-center py-10 text-xs text-slate-500 glass-panel rounded-2xl border border-slate-800/40">
                      Deliverables will appear here once the editing team uploads the master grade.
                    </div>
                  )}
                </div>
              </div>

              {/* Invoices & Settlement Section */}
              <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800/60 space-y-5 shadow-xl">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-emerald-500/12 text-emerald-400">
                      <Receipt className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-base text-white tracking-tight">Invoices & Payment Settlement</h3>
                      <p className="text-xs text-slate-500">GST-compliant invoicing & UPI/Card gateway</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  {booking.invoices?.map((inv: any) => (
                    <div
                      key={inv.id}
                      className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800/70 flex flex-wrap items-center justify-between gap-4 hover:border-slate-700 transition-all"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-bold text-sm text-white font-mono">{inv.invoiceNumber}</p>
                          <span
                            className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                              inv.status === 'PAID'
                                ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/25'
                                : 'bg-amber-500/15 text-amber-400 border border-amber-500/25'
                            }`}
                          >
                            {inv.status}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-1">
                          Due Date: {formatDate(inv.dueDate)} · Subtotal: {formatCurrency(inv.subtotal)} (+GST {formatCurrency(inv.taxAmount)})
                        </p>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Total Payable</p>
                          <p className="text-lg font-bold text-emerald-400">{formatCurrency(inv.totalAmount)}</p>
                        </div>

                        {inv.status !== 'PAID' ? (
                          <button
                            onClick={() =>
                              setPaymentModalInvoice({
                                ...inv,
                                booking: {
                                  ...booking,
                                  business,
                                  client,
                                },
                              })
                            }
                            className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold flex items-center gap-2 transition-all shadow-lg shadow-emerald-600/20"
                          >
                            <CreditCard className="w-4 h-4" /> Pay via Razorpay
                          </button>
                        ) : (
                          <div className="px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm">
                            <CheckCircle2 className="w-4 h-4" /> Payment Settled
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Direct WhatsApp Assistance Box */}
              <div className="max-w-md">
                <WhatsAppInlineCTA businessSlug={business.slug} />
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/30 bg-[#0A0F1E]/50 py-6 mt-12 text-center text-xs text-slate-500 relative z-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-wrap items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} {business.name} • Operated by Sagar Dey</p>
          <div className="flex items-center gap-4 text-[11px]">
            <a href="https://instagram.com/sagarxded" target="_blank" className="text-pink-400 hover:underline">@sagarxded</a>
            <span>•</span>
            <a href="https://sagarxded.vercel.app" target="_blank" className="text-amber-400 hover:underline">sagarxded.vercel.app</a>
            <span>•</span>
            <a href="https://wa.me/918240620929" target="_blank" className="text-emerald-400 hover:underline">+91 82406 20929</a>
          </div>
        </div>
      </footer>

      {/* Floating Widgets */}
      <WhatsAppButton />
      <ChatbotWidget businessSlug={business.slug} />

      {/* Payment Simulator */}
      <PaymentSimModal
        isOpen={!!paymentModalInvoice}
        onClose={() => setPaymentModalInvoice(null)}
        invoice={paymentModalInvoice}
        onPaid={loadPortal}
      />
    </div>
  );
}

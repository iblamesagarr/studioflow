'use client';

import React, { useEffect, useState } from 'react';
import { Header } from '@/components/layout/Header';
import { useTenant } from '@/components/Providers';
import { PaymentSimModal } from '@/components/modals/PaymentSimModal';
import { formatCurrency, formatDate } from '@/lib/utils';
import {
  Receipt,
  CheckCircle2,
  Clock,
  Printer,
  Sparkles,
  ArrowUpRight,
  Filter,
  ShieldCheck,
  CreditCard,
  Building2,
  RefreshCw,
} from 'lucide-react';

export default function InvoicesPage() {
  const { currentTenant } = useTenant();
  const [bookings, setBookings] = useState<any[]>([]);
  const [selectedStatus, setSelectedStatus] = useState<string>('ALL');
  const [paymentModalInvoice, setPaymentModalInvoice] = useState<any | null>(null);
  const [printingInvoice, setPrintingInvoice] = useState<any | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const loadData = async () => {
    try {
      setIsLoading(true);
      const res = await fetch('/api/bookings');
      const data = await res.json();
      if (data.success) {
        setBookings(data.data);
      }
    } catch (err) {
      console.error('Failed to load invoices', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [currentTenant.id]);

  // Extract all invoices from bookings
  const allInvoices = bookings.flatMap((booking) =>
    (booking.invoices || []).map((inv: any) => ({
      ...inv,
      booking,
    }))
  );

  const filteredInvoices = allInvoices.filter((inv) =>
    selectedStatus === 'ALL' ? true : inv.status === selectedStatus
  );

  const totalBilled = allInvoices.reduce((sum, inv) => sum + inv.totalAmount, 0);
  const totalPaid = allInvoices
    .filter((inv) => inv.status === 'PAID')
    .reduce((sum, inv) => sum + inv.totalAmount, 0);
  const totalPending = allInvoices
    .filter((inv) => inv.status === 'PENDING')
    .reduce((sum, inv) => sum + inv.totalAmount, 0);

  return (
    <div className="flex-1 flex flex-col min-w-0">
      <Header
        title="Invoices & Revenue Hub"
        subtitle={`Itemized billing, GST calculations, and Razorpay settlements for ${currentTenant.name}`}
      />

      <main className="p-8 space-y-6 max-w-7xl">
        {/* KPI Banner */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-1">
            <span className="text-xs font-semibold text-slate-400">Total Billed</span>
            <p className="text-2xl font-bold text-white tracking-tight">{formatCurrency(totalBilled)}</p>
            <p className="text-[11px] text-slate-500">{allInvoices.length} invoices generated</p>
          </div>

          <div className="glass-panel p-5 rounded-2xl border border-emerald-500/20 space-y-1">
            <span className="text-xs font-semibold text-emerald-400">Collected Revenue</span>
            <p className="text-2xl font-bold text-emerald-300 tracking-tight">{formatCurrency(totalPaid)}</p>
            <p className="text-[11px] text-emerald-400/80">Reconciled via Razorpay / Bank</p>
          </div>

          <div className="glass-panel p-5 rounded-2xl border border-amber-500/20 space-y-1">
            <span className="text-xs font-semibold text-amber-400">Pending Receivables</span>
            <p className="text-2xl font-bold text-amber-300 tracking-tight">{formatCurrency(totalPending)}</p>
            <p className="text-[11px] text-amber-400/80">Awaiting client payment</p>
          </div>
        </div>

        {/* Filter Toolbar */}
        <div className="flex items-center justify-between pb-2 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-500 uppercase mr-1">Status:</span>
            {['ALL', 'PENDING', 'PAID'].map((st) => (
              <button
                key={st}
                onClick={() => setSelectedStatus(st)}
                className={`text-xs px-3 py-1.5 rounded-xl font-semibold transition-all ${
                  selectedStatus === st
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'bg-slate-900/60 text-slate-400 hover:bg-slate-800 hover:text-slate-200 border border-slate-800'
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          <button
            onClick={loadData}
            className="p-1.5 rounded-lg bg-slate-900 text-slate-400 hover:text-white"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>

        {/* Invoices Table */}
        <div className="glass-panel rounded-2xl border border-slate-800 overflow-hidden shadow-md">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-900/80 border-b border-slate-800 text-slate-400 uppercase font-semibold text-[11px]">
                <tr>
                  <th className="p-4">Invoice #</th>
                  <th className="p-4">Client & Scope</th>
                  <th className="p-4">Subtotal</th>
                  <th className="p-4">GST Tax</th>
                  <th className="p-4">Total Amount</th>
                  <th className="p-4">Due Date</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-300">
                {filteredInvoices.map((inv) => (
                  <tr key={inv.id} className="hover:bg-slate-900/40 transition-colors">
                    <td className="p-4 font-mono font-bold text-white">{inv.invoiceNumber}</td>
                    <td className="p-4">
                      <p className="font-semibold text-white">{inv.booking.client.name}</p>
                      <p className="text-[11px] text-slate-500">{inv.booking.title}</p>
                    </td>
                    <td className="p-4">{formatCurrency(inv.subtotal)}</td>
                    <td className="p-4 text-slate-400">+{formatCurrency(inv.taxAmount)}</td>
                    <td className="p-4 font-bold text-emerald-400">{formatCurrency(inv.totalAmount)}</td>
                    <td className="p-4 text-slate-400">{formatDate(inv.dueDate)}</td>
                    <td className="p-4">
                      <span
                        className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider ${
                          inv.status === 'PAID'
                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                            : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                        }`}
                      >
                        {inv.status}
                      </span>
                    </td>
                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => setPrintingInvoice(inv)}
                        className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-700 text-[11px] font-medium"
                      >
                        <Printer className="w-3.5 h-3.5 inline mr-1" /> View PDF
                      </button>

                      {inv.status !== 'PAID' && (
                        <button
                          onClick={() =>
                            setPaymentModalInvoice({
                              ...inv,
                              booking: {
                                ...inv.booking,
                                business: { name: currentTenant.name },
                              },
                            })
                          }
                          className="px-3 py-1 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-[11px] font-bold shadow-md"
                        >
                          Simulate Pay
                        </button>
                      )}
                    </td>
                  </tr>
                ))}

                {filteredInvoices.length === 0 && !isLoading && (
                  <tr>
                    <td colSpan={8} className="text-center py-12 text-slate-500">
                      No invoices found. Generate invoices from the Bookings pipeline.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Invoice Printable View Modal */}
      {printingInvoice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm">
          <div className="w-full max-w-2xl bg-white text-slate-900 rounded-2xl shadow-2xl p-8 space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-start border-b pb-6">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900">{currentTenant.name}</h2>
                <p className="text-xs text-slate-500">GST Registration: 27AABCT3518Q1Z4</p>
                <p className="text-xs text-slate-500">Official Tax Invoice</p>
              </div>
              <div className="text-right">
                <span className="text-xs font-bold font-mono px-3 py-1 bg-slate-100 rounded-lg">
                  {printingInvoice.invoiceNumber}
                </span>
                <p className="text-xs text-slate-500 mt-2">Issued: {formatDate(printingInvoice.createdAt)}</p>
                <p className="text-xs text-slate-500">Due: {formatDate(printingInvoice.dueDate)}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <p className="font-bold text-slate-700 uppercase tracking-wider text-[10px]">Billed To</p>
                <p className="font-semibold text-slate-900 text-sm mt-1">{printingInvoice.booking.client.name}</p>
                <p className="text-slate-600">{printingInvoice.booking.client.email}</p>
                <p className="text-slate-600">{printingInvoice.booking.client.phone}</p>
              </div>
              <div>
                <p className="font-bold text-slate-700 uppercase tracking-wider text-[10px]">Engagement</p>
                <p className="font-semibold text-slate-900 mt-1">{printingInvoice.booking.title}</p>
                <p className="text-slate-600">Scope: {printingInvoice.booking.eventType}</p>
              </div>
            </div>

            {/* Line Items Table */}
            <table className="w-full text-xs text-left border-t border-b">
              <thead>
                <tr className="border-b bg-slate-50 text-slate-600 font-bold">
                  <th className="py-2.5 px-3">Description</th>
                  <th className="py-2.5 px-3 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-800">
                <tr>
                  <td className="py-3 px-3">Professional Services & Deliverables ({printingInvoice.booking.eventType})</td>
                  <td className="py-3 px-3 text-right font-medium">{formatCurrency(printingInvoice.subtotal)}</td>
                </tr>
                {printingInvoice.discount > 0 && (
                  <tr className="text-rose-600">
                    <td className="py-2 px-3">Special Discount applied</td>
                    <td className="py-2 px-3 text-right">-{formatCurrency(printingInvoice.discount)}</td>
                  </tr>
                )}
                <tr>
                  <td className="py-2 px-3 text-slate-600">18% GST (CGST 9% + SGST 9%)</td>
                  <td className="py-2 px-3 text-right text-slate-600">+{formatCurrency(printingInvoice.taxAmount)}</td>
                </tr>
                <tr className="border-t-2 font-bold text-sm bg-slate-50">
                  <td className="py-3 px-3">Total Payable</td>
                  <td className="py-3 px-3 text-right text-emerald-700">{formatCurrency(printingInvoice.totalAmount)}</td>
                </tr>
              </tbody>
            </table>

            {/* Status Footer */}
            <div className="flex justify-between items-center pt-2">
              <div className="flex items-center gap-2">
                <span
                  className={`text-xs font-bold px-3 py-1 rounded-full ${
                    printingInvoice.status === 'PAID'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  Status: {printingInvoice.status}
                </span>
              </div>
              <button
                onClick={() => setPrintingInvoice(null)}
                className="px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold"
              >
                Close Print View
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Payment Simulator */}
      <PaymentSimModal
        isOpen={!!paymentModalInvoice}
        onClose={() => setPaymentModalInvoice(null)}
        invoice={paymentModalInvoice}
        onPaid={loadData}
      />
    </div>
  );
}

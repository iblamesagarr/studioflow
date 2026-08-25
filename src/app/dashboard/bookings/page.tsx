'use client';

import React, { useEffect, useState } from 'react';
import { Header } from '@/components/layout/Header';
import { useTenant } from '@/components/Providers';
import { useToast } from '@/components/ui/Toast';
import { CreateInvoiceModal } from '@/components/modals/CreateInvoiceModal';
import { PaymentSimModal } from '@/components/modals/PaymentSimModal';
import { formatCurrency, formatDate, formatFileSize } from '@/lib/utils';
import {
  Kanban,
  CheckCircle2,
  Clock,
  Package,
  Receipt,
  Plus,
  ArrowRight,
  Download,
  ExternalLink,
  Shield,
  FileVideo,
  FileCode,
  Image as ImageIcon,
  ChevronRight,
  Layers,
  Sparkles,
} from 'lucide-react';

export default function BookingsPage() {
  const { currentTenant } = useTenant();
  const { addToast } = useToast();
  const [bookings, setBookings] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Modals state
  const [invoiceModalBooking, setInvoiceModalBooking] = useState<any | null>(null);
  const [paymentModalInvoice, setPaymentModalInvoice] = useState<any | null>(null);
  const [addingDeliverableBookingId, setAddingDeliverableBookingId] = useState<string | null>(null);
  const [deliverableTitle, setDeliverableTitle] = useState('');
  const [deliverableType, setDeliverableType] = useState('video_4k');
  const [deliverableKey, setDeliverableKey] = useState('');

  const loadBookings = async () => {
    try {
      setIsLoading(true);
      const res = await fetch('/api/bookings');
      const data = await res.json();
      if (data.success) {
        setBookings(data.data);
      }
    } catch (err) {
      console.error('Failed to load bookings', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadBookings();
  }, [currentTenant.id]);

  const handleUpdateStatus = async (bookingId: string, nextStatus: string) => {
    try {
      const res = await fetch(`/api/bookings/${bookingId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus }),
      });
      const data = await res.json();
      if (data.success) {
        setBookings((prev) =>
          prev.map((b) => (b.id === bookingId ? { ...b, status: nextStatus } : b))
        );
        addToast({ type: 'success', title: 'Pipeline Updated', message: `Booking moved to ${nextStatus.replace('_', ' ')}` });
      }
    } catch (err) {
      console.error('Failed to update booking status', err);
    }
  };

  const handleAddDeliverable = async (bookingId: string) => {
    if (!deliverableTitle || !deliverableKey) return;
    try {
      const res = await fetch(`/api/bookings/${bookingId}/deliverables`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: deliverableTitle,
          fileType: deliverableType,
          s3Key: deliverableKey,
          fileSizeBytes: 480000000,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setAddingDeliverableBookingId(null);
        setDeliverableTitle('');
        setDeliverableKey('');
        loadBookings();
        addToast({ type: 'success', title: 'Deliverable Added', message: `"${deliverableTitle}" uploaded to vault` });
      }
    } catch (err) {
      console.error('Failed to add deliverable', err);
    }
  };

  const columns = [
    { id: 'CONFIRMED', title: 'Confirmed / Pre-Production', color: 'border-blue-500/40 text-blue-400' },
    { id: 'IN_PROGRESS', title: 'In Production & Editing', color: 'border-amber-500/40 text-amber-400' },
    { id: 'DELIVERED', title: 'Completed & Delivered', color: 'border-emerald-500/40 text-emerald-400' },
  ];

  return (
    <div className="flex-1 flex flex-col min-w-0">
      <Header
        title="Bookings Pipeline & Deliverables"
        subtitle="Track active studio commitments from contract through asset delivery and settlement"
      />

      <main className="p-8 space-y-6 max-w-[1600px]">
        {/* Kanban Board Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {columns.map((col) => {
            const columnBookings = bookings.filter((b) => b.status === col.id);

            return (
              <div
                key={col.id}
                className="glass-panel rounded-2xl border border-slate-800/90 flex flex-col min-h-[600px] overflow-hidden"
              >
                {/* Column Header */}
                <div className="p-4 border-b border-slate-800/80 bg-slate-900/60 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-current"></span>
                    <h3 className="font-bold text-xs uppercase tracking-wider text-white">{col.title}</h3>
                  </div>
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-slate-800 border border-slate-700 text-slate-300">
                    {columnBookings.length}
                  </span>
                </div>

                {/* Column Cards */}
                <div className="p-4 space-y-4 flex-1">
                  {columnBookings.map((booking) => (
                    <div
                      key={booking.id}
                      className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4 hover:border-slate-700 transition-all shadow-md group"
                    >
                      {/* Booking Title & Client */}
                      <div className="space-y-1">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-bold text-sm text-white leading-snug">{booking.title}</h4>
                          <span className="text-xs font-bold text-emerald-400 shrink-0">
                            {formatCurrency(booking.totalAmount)}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400">Client: <strong className="text-slate-300">{booking.client.name}</strong></p>
                      </div>

                      {/* Event Scope & Date */}
                      <div className="flex items-center justify-between text-[11px] text-slate-400 bg-slate-950/60 p-2.5 rounded-xl border border-slate-900">
                        <span>Scope: <strong className="text-slate-300">{booking.eventType}</strong></span>
                        <span>Date: <strong className="text-slate-300">{formatDate(booking.eventDate)}</strong></span>
                      </div>

                      {/* Deliverables Vault Section */}
                      <div className="space-y-2 pt-1 border-t border-slate-800/60">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                            <Package className="w-3.5 h-3.5 text-indigo-400" /> Deliverables ({booking.deliverables?.length || 0})
                          </span>
                          <button
                            onClick={() => setAddingDeliverableBookingId(booking.id)}
                            className="text-[11px] text-indigo-400 hover:text-indigo-300 flex items-center gap-0.5"
                          >
                            <Plus className="w-3 h-3" /> Add
                          </button>
                        </div>

                        {/* Deliverables List */}
                        <div className="space-y-1.5">
                          {booking.deliverables?.map((del: any) => (
                            <div
                              key={del.id}
                              className="p-2 rounded-lg bg-slate-950 border border-slate-800/80 flex items-center justify-between text-xs"
                            >
                              <div className="flex items-center gap-2 overflow-hidden">
                                <FileVideo className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                                <span className="text-slate-300 truncate">{del.title}</span>
                              </div>
                              <span className="text-[10px] text-slate-500 font-mono shrink-0">
                                {formatFileSize(del.fileSizeBytes)}
                              </span>
                            </div>
                          ))}
                        </div>

                        {/* Inline Add Deliverable Form */}
                        {addingDeliverableBookingId === booking.id && (
                          <div className="p-3 bg-slate-950 rounded-xl border border-indigo-500/30 space-y-2 mt-2">
                            <input
                              type="text"
                              placeholder="Title (e.g. Master 4K Film)"
                              value={deliverableTitle}
                              onChange={(e) => setDeliverableTitle(e.target.value)}
                              className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white"
                            />
                            <input
                              type="text"
                              placeholder="S3 Key or Cloud Link"
                              value={deliverableKey}
                              onChange={(e) => setDeliverableKey(e.target.value)}
                              className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white"
                            />
                            <div className="flex justify-end gap-2">
                              <button
                                onClick={() => setAddingDeliverableBookingId(null)}
                                className="px-2 py-1 text-[11px] text-slate-400"
                              >
                                Cancel
                              </button>
                              <button
                                onClick={() => handleAddDeliverable(booking.id)}
                                className="px-3 py-1 bg-indigo-600 text-white rounded-lg text-[11px] font-bold"
                              >
                                Upload to S3
                              </button>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Invoices & Settlement Section */}
                      <div className="space-y-2 pt-2 border-t border-slate-800/60">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                            <Receipt className="w-3.5 h-3.5 text-emerald-400" /> Invoices ({booking.invoices?.length || 0})
                          </span>
                          <button
                            onClick={() => setInvoiceModalBooking(booking)}
                            className="text-[11px] text-emerald-400 hover:text-emerald-300 flex items-center gap-0.5 font-medium"
                          >
                            <Plus className="w-3 h-3" /> Issue Invoice
                          </button>
                        </div>

                        {/* Invoices List */}
                        <div className="space-y-1.5">
                          {booking.invoices?.map((inv: any) => (
                            <div
                              key={inv.id}
                              className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs"
                            >
                              <div>
                                <p className="font-semibold text-white">{inv.invoiceNumber}</p>
                                <p className="text-[10px] text-slate-500">{formatCurrency(inv.totalAmount)}</p>
                              </div>
                              <div className="flex items-center gap-2">
                                <span
                                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                    inv.status === 'PAID'
                                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                                      : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                                  }`}
                                >
                                  {inv.status}
                                </span>
                                {inv.status !== 'PAID' && (
                                  <button
                                    onClick={() =>
                                      setPaymentModalInvoice({
                                        ...inv,
                                        booking: {
                                          ...booking,
                                          business: { name: currentTenant.name },
                                        },
                                      })
                                    }
                                    className="px-2 py-1 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-[10px] font-bold"
                                  >
                                    Pay Demo
                                  </button>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Status Transition Footer */}
                      <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
                        {booking.status === 'CONFIRMED' && (
                          <button
                            onClick={() => handleUpdateStatus(booking.id, 'IN_PROGRESS')}
                            className="w-full py-2 bg-amber-600/20 hover:bg-amber-600/30 border border-amber-500/40 text-amber-300 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all"
                          >
                            Advance to In Production <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        )}
                        {booking.status === 'IN_PROGRESS' && (
                          <button
                            onClick={() => handleUpdateStatus(booking.id, 'DELIVERED')}
                            className="w-full py-2 bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 text-emerald-300 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all"
                          >
                            Complete & Deliver to Vault <CheckCircle2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                        {booking.status === 'DELIVERED' && (
                          <div className="w-full py-1.5 text-center text-xs font-semibold text-emerald-400 bg-emerald-500/10 rounded-xl border border-emerald-500/20 flex items-center justify-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Completed & Sealed
                          </div>
                        )}
                      </div>
                    </div>
                  ))}

                  {columnBookings.length === 0 && (
                    <div className="text-center py-16 text-xs text-slate-500">
                      No bookings in this stage
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </main>

      {/* Invoice Generator Modal */}
      <CreateInvoiceModal
        isOpen={!!invoiceModalBooking}
        onClose={() => setInvoiceModalBooking(null)}
        booking={invoiceModalBooking}
        onCreated={loadBookings}
      />

      {/* Payment Simulator Modal */}
      <PaymentSimModal
        isOpen={!!paymentModalInvoice}
        onClose={() => setPaymentModalInvoice(null)}
        invoice={paymentModalInvoice}
        onPaid={loadBookings}
      />
    </div>
  );
}

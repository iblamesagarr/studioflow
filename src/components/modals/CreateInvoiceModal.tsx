'use client';

import React, { useState } from 'react';
import { Receipt, X, IndianRupee, Percent, Calendar, CheckCircle2, Loader2 } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';

interface CreateInvoiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  booking: {
    id: string;
    title: string;
    totalAmount: number;
    client: { name: string; email: string };
  } | null;
  onCreated?: () => void;
}

export function CreateInvoiceModal({ isOpen, onClose, booking, onCreated }: CreateInvoiceModalProps) {
  const [subtotal, setSubtotal] = useState<number>(100000);
  const [taxPercent, setTaxPercent] = useState<number>(18);
  const [discount, setDiscount] = useState<number>(0);
  const [dueDateDays, setDueDateDays] = useState<number>(14);
  const [isLoading, setIsLoading] = useState(false);

  React.useEffect(() => {
    if (booking) {
      setSubtotal(booking.totalAmount || 100000);
    }
  }, [booking]);

  if (!isOpen || !booking) return null;

  const taxable = Math.max(0, subtotal - discount);
  const taxAmount = (taxable * taxPercent) / 100;
  const totalAmount = taxable + taxAmount;

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setIsLoading(true);
      const res = await fetch(`/api/bookings/${booking.id}/invoices`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subtotal: Number(subtotal),
          taxPercent: Number(taxPercent),
          discount: Number(discount),
          dueDateDays: Number(dueDateDays),
        }),
      });
      const data = await res.json();
      if (data.success) {
        if (onCreated) onCreated();
        onClose();
      }
    } catch (err) {
      console.error('Failed to create invoice', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-lg bg-[#0F172A] border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        {/* Modal Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-900/60">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
              <Receipt className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base text-white">Generate Itemized GST Invoice</h3>
              <p className="text-xs text-slate-400">
                For: <span className="text-slate-200 font-medium">{booking.title}</span>
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleCreate} className="p-6 space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300">Base Subtotal Amount (INR)</label>
            <input
              type="number"
              min="0"
              required
              step="1000"
              value={subtotal}
              onChange={(e) => setSubtotal(Number(e.target.value))}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-white focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">GST / Tax Rate (%)</label>
              <select
                value={taxPercent}
                onChange={(e) => setTaxPercent(Number(e.target.value))}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500"
              >
                <option value={18}>18% GST (Standard)</option>
                <option value={12}>12% GST</option>
                <option value={5}>5% GST</option>
                <option value={0}>0% (Exempt)</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">Discount / Deduction (INR)</label>
              <input
                type="number"
                min="0"
                step="500"
                value={discount}
                onChange={(e) => setDiscount(Number(e.target.value))}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300">Payment Due Term</label>
            <select
              value={dueDateDays}
              onChange={(e) => setDueDateDays(Number(e.target.value))}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500"
            >
              <option value={7}>Net 7 Days</option>
              <option value={14}>Net 14 Days (Standard)</option>
              <option value={30}>Net 30 Days</option>
              <option value={0}>Due on Receipt</option>
            </select>
          </div>

          {/* Breakdown Preview Box */}
          <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-2">
            <div className="flex justify-between text-xs text-slate-400">
              <span>Subtotal</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-xs text-rose-400">
                <span>Discount</span>
                <span>-{formatCurrency(discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-xs text-slate-400">
              <span>GST ({taxPercent}%)</span>
              <span>+{formatCurrency(taxAmount)}</span>
            </div>
            <div className="pt-2 border-t border-slate-800 flex justify-between text-sm font-bold text-emerald-400">
              <span>Final Total</span>
              <span>{formatCurrency(totalAmount)}</span>
            </div>
          </div>

          <div className="pt-2 flex items-center justify-between border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-slate-400 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold flex items-center gap-2 transition-all shadow-md"
            >
              {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Generate & Issue Invoice'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

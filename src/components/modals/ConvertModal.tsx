'use client';

import React, { useState } from 'react';
import { Kanban, X, Check, Calendar, IndianRupee, ArrowRight, Loader2 } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';

interface ConvertModalProps {
  isOpen: boolean;
  onClose: () => void;
  inquiry: {
    id: string;
    message: string;
    estimatedBudget?: number | null;
    client: { id: string; name: string; email: string };
  } | null;
  onConverted?: () => void;
}

export function ConvertModal({ isOpen, onClose, inquiry, onConverted }: ConvertModalProps) {
  const [title, setTitle] = useState('');
  const [eventType, setEventType] = useState('Luxury Wedding & Cinema');
  const [eventDate, setEventDate] = useState('');
  const [totalAmount, setTotalAmount] = useState<number>(350000);
  const [notes, setNotes] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  React.useEffect(() => {
    if (inquiry) {
      setTitle(`${inquiry.client.name} — Project`);
      setTotalAmount(inquiry.estimatedBudget || 350000);
      setNotes(`Converted from inquiry:\n"${inquiry.message.slice(0, 120)}..."`);
    }
  }, [inquiry]);

  if (!isOpen || !inquiry) return null;

  const handleConvert = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setIsLoading(true);
      const res = await fetch(`/api/inquiries/${inquiry.id}/convert`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          eventType,
          eventDate: eventDate || undefined,
          totalAmount: Number(totalAmount),
          notes,
        }),
      });
      const data = await res.json();
      if (data.success) {
        if (onConverted) onConverted();
        onClose();
      }
    } catch (err) {
      console.error('Failed to convert inquiry', err);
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
            <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
              <Kanban className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base text-white">Convert Inquiry to Confirmed Booking</h3>
              <p className="text-xs text-slate-400">
                Client: <span className="text-slate-200 font-medium">{inquiry.client.name}</span>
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
        <form onSubmit={handleConvert} className="p-6 space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300">Booking Title</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs font-medium text-white focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">Service / Scope</label>
              <select
                value={eventType}
                onChange={(e) => setEventType(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500"
              >
                <option value="Destination Wedding & Cinema">Destination Wedding & Cinema</option>
                <option value="Pre-Wedding Teaser">Pre-Wedding Teaser</option>
                <option value="Full-Stack Web App">Full-Stack Web App</option>
                <option value="Design System & Branding">Design System & Branding</option>
                <option value="Editorial & Portraiture">Editorial & Portraiture</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-slate-400" /> Target Date
              </label>
              <input
                type="date"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300 flex items-center gap-1">
              <IndianRupee className="w-3.5 h-3.5 text-emerald-400" /> Agreed Contract Amount (INR)
            </label>
            <input
              type="number"
              min="0"
              step="5000"
              value={totalAmount}
              onChange={(e) => setTotalAmount(Number(e.target.value))}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs font-bold text-emerald-400 focus:outline-none focus:border-emerald-500"
            />
            <p className="text-[11px] text-slate-500">Preview: {formatCurrency(totalAmount)}</p>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300">Staff Operational Notes</label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
            />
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
              className="px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-semibold flex items-center gap-2 transition-all shadow-md"
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  Confirm & Move to Pipeline <ArrowRight className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

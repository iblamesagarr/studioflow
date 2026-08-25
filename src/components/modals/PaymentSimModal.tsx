'use client';

import React, { useState } from 'react';
import { CreditCard, X, CheckCircle2, ShieldCheck, IndianRupee, Loader2, Sparkles } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';
import confetti from 'canvas-confetti';

interface PaymentSimModalProps {
  isOpen: boolean;
  onClose: () => void;
  invoice: {
    id: string;
    invoiceNumber: string;
    totalAmount: number;
    booking: {
      title: string;
      business: { name: string };
      client: { name: string; email: string };
    };
  } | null;
  onPaid?: () => void;
}

export function PaymentSimModal({ isOpen, onClose, invoice, onPaid }: PaymentSimModalProps) {
  const [method, setMethod] = useState<'UPI' | 'CARD' | 'NETBANKING'>('UPI');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen || !invoice) return null;

  const handlePay = async () => {
    try {
      setIsLoading(true);
      const res = await fetch(`/api/invoices/${invoice.id}/pay`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          simulate: true,
          paymentMethod: method,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setIsSuccess(true);
        // Trigger celebratory confetti
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
        });

        setTimeout(() => {
          if (onPaid) onPaid();
          onClose();
          setIsSuccess(false);
        }, 2000);
      }
    } catch (err) {
      console.error('Payment failed', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-md bg-[#0F172A] border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        {/* Modal Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-900/60">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
              <CreditCard className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base text-white">Razorpay Secure Checkout</h3>
              <p className="text-xs text-slate-400">
                Invoice: <span className="text-slate-200 font-medium">{invoice.invoiceNumber}</span>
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

        {/* Content */}
        {isSuccess ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/30 animate-bounce">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-white">Payment Successful!</h4>
              <p className="text-xs text-slate-400 mt-1">
                Receipt and confirmation sent to {invoice.booking.client.email}
              </p>
            </div>
            <div className="p-3 bg-slate-900 rounded-xl text-xs font-mono text-emerald-400">
              Transaction ID: pay_live_{Math.random().toString(36).substring(2, 10)}
            </div>
          </div>
        ) : (
          <div className="p-6 space-y-5">
            {/* Amount Banner */}
            <div className="p-4 rounded-xl bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border border-indigo-500/20 flex items-center justify-between">
              <div>
                <p className="text-[11px] text-slate-400 font-semibold uppercase">Total Payable</p>
                <p className="text-2xl font-bold text-white tracking-tight">
                  {formatCurrency(invoice.totalAmount)}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[11px] text-slate-400">Merchant</p>
                <p className="text-xs font-bold text-indigo-400">{invoice.booking.business.name}</p>
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-300">Choose Payment Method</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'UPI', label: 'UPI (GPay/PhonePe)', badge: 'Fastest' },
                  { id: 'CARD', label: 'Credit/Debit Card', badge: 'Secure' },
                  { id: 'NETBANKING', label: 'NetBanking', badge: 'All Banks' },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMethod(m.id as any)}
                    className={`p-3 rounded-xl text-left border transition-all ${
                      method === m.id
                        ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-inner'
                        : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:bg-slate-800/60'
                    }`}
                  >
                    <p className="text-xs font-bold">{m.id}</p>
                    <p className="text-[10px] text-indigo-400 mt-0.5">{m.badge}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="p-3 bg-slate-900/80 border border-slate-800 rounded-xl flex items-center gap-2 text-[11px] text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Razorpay 256-bit SSL encrypted. Instant webhook reconciliation.</span>
            </div>

            <button
              onClick={handlePay}
              disabled={isLoading}
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all shadow-lg glow-gold"
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <Sparkles className="w-4 h-4" /> Simulate & Pay {formatCurrency(invoice.totalAmount)}
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

'use client';

import React, { useEffect, useState } from 'react';
import { Header } from '@/components/layout/Header';
import { useTenant } from '@/components/Providers';
import { useToast } from '@/components/ui/Toast';
import { DraftReplyModal } from '@/components/modals/DraftReplyModal';
import { ConvertModal } from '@/components/modals/ConvertModal';
import { formatCurrency, formatDate } from '@/lib/utils';
import {
  Sparkles,
  Bot,
  Mail,
  Phone,
  Calendar,
  CheckCircle2,
  Clock,
  ArrowRight,
  RefreshCw,
  Kanban,
  Filter,
  Send,
  MessageSquare,
  AlertCircle,
  TrendingUp,
} from 'lucide-react';

export default function InquiriesPage() {
  const { currentTenant } = useTenant();
  const { addToast } = useToast();
  const [inquiries, setInquiries] = useState<any[]>([]);
  const [selectedStatus, setSelectedStatus] = useState<string>('ALL');
  const [isLoading, setIsLoading] = useState(true);
  const [triagingId, setTriagingId] = useState<string | null>(null);

  // Modals state
  const [draftModalInquiry, setDraftModalInquiry] = useState<any | null>(null);
  const [convertModalInquiry, setConvertModalInquiry] = useState<any | null>(null);

  const loadInquiries = async () => {
    try {
      setIsLoading(true);
      const url = selectedStatus === 'ALL' ? '/api/inquiries' : `/api/inquiries?status=${selectedStatus}`;
      const res = await fetch(url);
      const data = await res.json();
      if (data.success) {
        setInquiries(data.data);
      }
    } catch (err) {
      console.error('Failed to load inquiries', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadInquiries();
  }, [currentTenant.id, selectedStatus]);

  const handleRetriage = async (inquiryId: string) => {
    try {
      setTriagingId(inquiryId);
      const res = await fetch(`/api/inquiries/${inquiryId}/triage`, {
        method: 'POST',
      });
      const data = await res.json();
      if (data.success) {
        setInquiries((prev) =>
          prev.map((i) => (i.id === inquiryId ? { ...i, ...data.data } : i))
        );
        addToast({ type: 'success', title: 'AI Triage Complete', message: `Priority score: P${data.data?.aiPriority || '?'}` });
      }
    } catch (err) {
      console.error('Re-triage failed', err);
      addToast({ type: 'error', title: 'Triage failed', message: 'Could not re-analyze lead' });
    } finally {
      setTriagingId(null);
    }
  };

  const handleStatusChange = async (inquiryId: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/inquiries/${inquiryId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      const data = await res.json();
      if (data.success) {
        setInquiries((prev) =>
          prev.map((i) => (i.id === inquiryId ? { ...i, status: newStatus } : i))
        );
        addToast({ type: 'info', title: 'Status Updated', message: `Lead moved to ${newStatus}` });
      }
    } catch (err) {
      console.error('Status update failed', err);
    }
  };

  const getPriorityColor = (priority: number = 3) => {
    switch (priority) {
      case 1:
        return 'bg-rose-500/20 text-rose-300 border-rose-500/30';
      case 2:
        return 'bg-amber-500/20 text-amber-300 border-amber-500/30';
      case 3:
        return 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30';
      default:
        return 'bg-slate-500/20 text-slate-400 border-slate-500/30';
    }
  };

  const getSentimentLabel = (sentiment: string = 'high_intent') => {
    switch (sentiment) {
      case 'high_intent':
        return '⚡ High Intent';
      case 'budget_conscious':
        return '💰 Budget Conscious';
      case 'exploratory':
        return '🔍 Exploratory';
      default:
        return '✨ Lead';
    }
  };

  return (
    <div className="flex-1 flex flex-col min-w-0">
      <Header
        title="Inquiries & AI Triage Center"
        subtitle={`Claude 3.5 Sonnet scoring, intent triage, and follow-up draft generation`}
        action={
          <button
            onClick={loadInquiries}
            className="px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Refresh Inbox
          </button>
        }
      />

      <main className="p-8 space-y-6 max-w-7xl">
        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-2 border-b border-slate-800">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-1 mr-1">
              <Filter className="w-3.5 h-3.5" /> Filter:
            </span>
            {['ALL', 'NEW', 'CONTACTED', 'QUOTED', 'CONVERTED', 'LOST'].map((st) => (
              <button
                key={st}
                onClick={() => setSelectedStatus(st)}
                className={`text-xs px-3 py-1.5 rounded-xl font-semibold transition-all ${
                  selectedStatus === st
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'bg-slate-900/60 text-slate-400 hover:bg-slate-800/80 hover:text-slate-200 border border-slate-800'
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          <div className="text-xs text-slate-400 font-mono">
            Showing <strong>{inquiries.length}</strong> inquiries
          </div>
        </div>

        {/* Inquiries Cards Stream */}
        <div className="space-y-4">
          {inquiries.map((inquiry) => {
            const isTriaging = triagingId === inquiry.id;
            const priority = inquiry.aiPriority || 3;

            return (
              <div
                key={inquiry.id}
                className="glass-panel p-6 rounded-2xl border border-slate-800/80 space-y-5 hover:border-slate-700 transition-all shadow-md"
              >
                {/* Header: Client info & Priority Tag */}
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-bold text-base text-white">{inquiry.client.name}</h3>
                      <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${getPriorityColor(priority)}`}>
                        P{priority} Priority
                      </span>
                      {inquiry.aiSentiment && (
                        <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-slate-800 border border-slate-700 text-slate-300">
                          {getSentimentLabel(inquiry.aiSentiment)}
                        </span>
                      )}
                      <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400">
                        {inquiry.source}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 pt-0.5">
                      <span className="flex items-center gap-1">
                        <Mail className="w-3.5 h-3.5 text-slate-500" /> {inquiry.client.email}
                      </span>
                      {inquiry.client.phone && (
                        <span className="flex items-center gap-1">
                          <Phone className="w-3.5 h-3.5 text-slate-500" /> {inquiry.client.phone}
                        </span>
                      )}
                      <span className="flex items-center gap-1 text-slate-500">
                        <Clock className="w-3.5 h-3.5" /> Received {formatDate(inquiry.createdAt)}
                      </span>
                    </div>
                  </div>

                  {/* Status Dropdown */}
                  <div className="flex items-center gap-2">
                    <select
                      value={inquiry.status}
                      onChange={(e) => handleStatusChange(inquiry.id, e.target.value)}
                      className="bg-slate-900 border border-slate-700 rounded-xl px-3 py-1.5 text-xs font-semibold text-white focus:outline-none focus:border-indigo-500"
                    >
                      <option value="NEW">Status: NEW</option>
                      <option value="CONTACTED">Status: CONTACTED</option>
                      <option value="QUOTED">Status: QUOTED</option>
                      <option value="CONVERTED">Status: CONVERTED</option>
                      <option value="LOST">Status: LOST</option>
                    </select>
                  </div>
                </div>

                {/* AI Executive Summary Card */}
                {inquiry.aiSummary && (
                  <div className="p-4 rounded-xl bg-gradient-to-r from-indigo-950/40 via-purple-950/20 to-slate-900/40 border border-indigo-500/20 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-indigo-400 flex items-center gap-1.5 uppercase tracking-wider">
                        <Bot className="w-3.5 h-3.5 text-indigo-400" /> Claude 3.5 Sonnet Triage Summary
                      </span>
                      {inquiry.estimatedBudget && (
                        <span className="text-xs font-bold text-emerald-400">
                          Extracted Budget: {formatCurrency(inquiry.estimatedBudget)}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-200 leading-relaxed">{inquiry.aiSummary}</p>
                  </div>
                )}

                {/* Raw Client Inquiry Text */}
                <div className="space-y-1">
                  <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                    Original Client Message
                  </span>
                  <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/60 p-3.5 rounded-xl border border-slate-900">
                    "{inquiry.message}"
                  </p>
                </div>

                {/* Action Buttons Toolbar */}
                <div className="pt-2 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleRetriage(inquiry.id)}
                      disabled={isTriaging}
                      className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 text-xs font-medium flex items-center gap-1.5 transition-all"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${isTriaging ? 'animate-spin text-indigo-400' : ''}`} />
                      {isTriaging ? 'Analyzing...' : 'Re-Run AI Triage'}
                    </button>
                  </div>

                  <div className="flex items-center gap-2.5">
                    {/* Draft Reply Button */}
                    <button
                      onClick={() => setDraftModalInquiry(inquiry)}
                      className="px-4 py-2 bg-indigo-600/20 hover:bg-indigo-600/30 border border-indigo-500/40 text-indigo-300 rounded-xl text-xs font-bold flex items-center gap-2 transition-all"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                      {inquiry.aiDraftReply ? 'Review AI Draft' : 'Draft AI Reply'}
                    </button>

                    {/* Convert to Booking Button */}
                    {inquiry.status !== 'CONVERTED' ? (
                      <button
                        onClick={() => setConvertModalInquiry(inquiry)}
                        className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-md"
                      >
                        <Kanban className="w-3.5 h-3.5" /> Convert to Booking
                      </button>
                    ) : (
                      <span className="text-xs text-emerald-400 font-semibold px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Converted in Pipeline
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          {inquiries.length === 0 && !isLoading && (
            <div className="glass-panel text-center py-16 rounded-2xl border border-slate-800 space-y-3">
              <Sparkles className="w-8 h-8 text-slate-600 mx-auto" />
              <h4 className="font-bold text-sm text-slate-300">No Inquiries in this Category</h4>
              <p className="text-xs text-slate-500">All leads are triaged or converted.</p>
            </div>
          )}
        </div>
      </main>

      {/* Modals */}
      <DraftReplyModal
        isOpen={!!draftModalInquiry}
        onClose={() => setDraftModalInquiry(null)}
        inquiry={draftModalInquiry}
        onSaved={loadInquiries}
      />

      <ConvertModal
        isOpen={!!convertModalInquiry}
        onClose={() => setConvertModalInquiry(null)}
        inquiry={convertModalInquiry}
        onConverted={loadInquiries}
      />
    </div>
  );
}

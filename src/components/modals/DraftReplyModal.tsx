'use client';

import React, { useState } from 'react';
import { Sparkles, X, Copy, Check, Send, Bot, RefreshCw } from 'lucide-react';

interface DraftReplyModalProps {
  isOpen: boolean;
  onClose: () => void;
  inquiry: {
    id: string;
    client: { name: string; email: string };
    message: string;
    aiDraftReply?: string | null;
  } | null;
  onSaved?: () => void;
}

export function DraftReplyModal({ isOpen, onClose, inquiry, onSaved }: DraftReplyModalProps) {
  const [tone, setTone] = useState<'warm_emotive' | 'professional_direct' | 'creative_punchy'>('warm_emotive');
  const [customInstructions, setCustomInstructions] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isSent, setIsSent] = useState(false);

  // Initialize draft if already present
  React.useEffect(() => {
    if (inquiry?.aiDraftReply) {
      const match = inquiry.aiDraftReply.match(/^Subject:\s*(.*?)\n\n([\s\S]*)$/);
      if (match) {
        setSubject(match[1]);
        setBody(match[2]);
      } else {
        setBody(inquiry.aiDraftReply);
      }
    } else {
      setSubject('');
      setBody('');
    }
    setIsSent(false);
  }, [inquiry]);

  if (!isOpen || !inquiry) return null;

  const handleGenerate = async () => {
    try {
      setIsLoading(true);
      const res = await fetch(`/api/inquiries/${inquiry.id}/draft-reply`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tone, customInstructions }),
      });
      const data = await res.json();
      if (data.success) {
        setSubject(data.data.subject);
        setBody(data.data.body);
      }
    } catch (err) {
      console.error('Failed to generate draft', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(`Subject: ${subject}\n\n${body}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSendAndContact = async () => {
    try {
      setIsLoading(true);
      // Update status to CONTACTED
      await fetch(`/api/inquiries/${inquiry.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'CONTACTED' }),
      });
      setIsSent(true);
      if (onSaved) onSaved();
      setTimeout(() => {
        onClose();
      }, 1200);
    } catch (err) {
      console.error('Failed to mark contacted', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-2xl bg-[#0F172A] border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-900/60">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base text-white">AI Follow-Up Reply Drafter</h3>
              <p className="text-xs text-slate-400">
                To: <span className="text-slate-200 font-medium">{inquiry.client.name}</span> ({inquiry.client.email})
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

        {/* Modal Body */}
        <div className="p-6 space-y-5 overflow-y-auto">
          {/* Tone Selector & Custom Instructions */}
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Select Tone & Brand Personality
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'warm_emotive', label: 'Warm & Emotive', desc: 'Luxury weddings & films' },
                { id: 'professional_direct', label: 'Professional & Direct', desc: 'Milestone & timeline' },
                { id: 'creative_punchy', label: 'Creative & Punchy', desc: 'Tech & modern brand' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTone(t.id as any)}
                  className={`p-3 rounded-xl text-left border transition-all ${
                    tone === t.id
                      ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-inner'
                      : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
                  }`}
                >
                  <p className="text-xs font-bold">{t.label}</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">{t.desc}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Optional: Add specific note (e.g. mention we only have 2 slots in Nov)..."
              value={customInstructions}
              onChange={(e) => setCustomInstructions(e.target.value)}
              className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
            <button
              onClick={handleGenerate}
              disabled={isLoading}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold flex items-center gap-2 transition-all shadow-md shrink-0"
            >
              {isLoading ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Bot className="w-3.5 h-3.5" />}
              Generate Draft
            </button>
          </div>

          {/* Subject Line */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-400">Subject Line</label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Email Subject Line"
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2 text-xs font-medium text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
          </div>

          {/* Email Body */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-slate-400">
                Email Body <span className="text-[11px] text-indigo-400">(Human Review & Edit)</span>
              </label>
              <button
                onClick={handleCopy}
                disabled={!body}
                className="text-[11px] text-slate-400 hover:text-white flex items-center gap-1 transition-colors"
              >
                {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                {copied ? 'Copied!' : 'Copy to Clipboard'}
              </button>
            </div>
            <textarea
              rows={8}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Click 'Generate Draft' or write your reply here..."
              className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 leading-relaxed font-sans"
            />
          </div>

          <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl flex items-center gap-2 text-[11px] text-amber-300">
            <Bot className="w-4 h-4 shrink-0 text-amber-400" />
            <span>
              <strong>Human-in-the-Loop Safety Rule:</strong> AI drafts are never sent automatically. Review and edit before dispatching.
            </span>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-900/60 flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-colors"
          >
            Cancel
          </button>
          <div className="flex items-center gap-2">
            <button
              onClick={handleSendAndContact}
              disabled={isLoading || !body || isSent}
              className="px-5 py-2 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white rounded-xl text-xs font-semibold flex items-center gap-2 transition-all shadow-md"
            >
              {isSent ? (
                <>
                  <Check className="w-3.5 h-3.5" /> Sent & Logged!
                </>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" /> Approve & Mark Contacted
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

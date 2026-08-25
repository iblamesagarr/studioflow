'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  Layers,
  Sparkles,
  Send,
  CheckCircle2,
  AlertCircle,
  Building2,
  Calendar,
  IndianRupee,
  Mail,
  User,
  Phone,
  MessageSquare,
  Loader2,
  ArrowRight,
  Camera,
  Code2,
  Star,
  Globe,
  ExternalLink,
  Quote,
} from 'lucide-react';
import { formatCurrency } from '@/lib/utils';
import confetti from 'canvas-confetti';
import { ChatbotWidget } from '@/components/widgets/ChatbotWidget';
import { WhatsAppButton } from '@/components/widgets/WhatsAppButton';
import { SocialBar } from '@/components/widgets/SocialBar';
import { WhatsAppInlineCTA } from '@/components/widgets/WhatsAppButton';
import { ClientReviewsSection, REAL_CLIENT_REVIEWS } from '@/components/widgets/ClientReviews';
import { ThemeToggle } from '@/components/theme/ThemeToggle';

export default function PublicInquiryPage() {
  const params = useParams();
  const slug = (params.slug as string) || 'vows-and-frames';
  const isVows = slug === 'vows-and-frames';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [source, setSource] = useState('website');
  const [message, setMessage] = useState('');
  const [estimatedBudget, setEstimatedBudget] = useState<number | undefined>(undefined);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<any | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          businessSlug: slug,
          name,
          email,
          phone,
          source,
          message,
          estimatedBudget: estimatedBudget ? Number(estimatedBudget) : undefined,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setError(data.error?.message || 'Failed to submit inquiry. Please check your fields.');
      } else {
        setSubmittedData(data.data);
        confetti({
          particleCount: 70,
          spread: 60,
          origin: { y: 0.6 },
        });
      }
    } catch (err: any) {
      setError('A network error occurred while submitting.');
    } finally {
      setIsLoading(false);
    }
  };

  const handlePreFillDemo = () => {
    if (isVows) {
      setName('Sneha & Arpan Chakraborty');
      setEmail('sneha.chakraborty@gmail.com');
      setPhone('+91 98301 22334');
      setSource('instagram');
      setEstimatedBudget(180000);
      setMessage(
        'Planning our 2-day wedding and reception ceremonies in Kolkata this December. We are looking for candid photography coverage, a short cinematic teaser reel, and full ceremony recordings.'
      );
    } else {
      setName('Aether Labs (YC S26)');
      setEmail('founder@aetherlabs.ai');
      setPhone('+1 650 334 9821');
      setSource('referral');
      setEstimatedBudget(420000);
      setMessage(
        'Need a high-performance Next.js 14 marketing frontend and full Tailwind design system tokens for our upcoming AI developer platform launch in 3 weeks.'
      );
    }
  };

  const accentFrom = isVows ? 'from-amber-500' : 'from-indigo-500';
  const accentTo = isVows ? 'to-amber-600' : 'to-indigo-600';
  const accentBg = isVows ? 'bg-amber-600' : 'bg-indigo-600';
  const accentHover = isVows ? 'hover:bg-amber-500' : 'hover:bg-indigo-500';
  const accentGlow = isVows ? 'shadow-amber-500/20' : 'shadow-indigo-500/20';
  const accentText = isVows ? 'text-amber-400' : 'text-indigo-400';
  const accentBorder = isVows ? 'border-amber-500/20' : 'border-indigo-500/20';

  // Highlighted real review for the sidebar
  const featuredReview = isVows ? REAL_CLIENT_REVIEWS[0] : REAL_CLIENT_REVIEWS[1];

  return (
    <div className="min-h-screen bg-[#060a13] text-slate-100 flex flex-col selection:bg-indigo-500/30 selection:text-white relative">
      {/* Ambient background */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className={`absolute -top-[20%] -right-[10%] w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] rounded-full opacity-[0.06] blur-[100px] ${isVows ? 'bg-amber-500' : 'bg-indigo-500'}`} />
        <div className="absolute bottom-[10%] -left-[10%] w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] rounded-full opacity-[0.04] bg-purple-500 blur-[80px]" />
      </div>

      {/* Header */}
      <header className="border-b border-slate-800/40 bg-[#0A0F1E]/80 backdrop-blur-xl px-6 lg:px-12 py-4 flex items-center justify-between relative z-10">
        <div className="flex items-center gap-3">
          <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${accentFrom} ${accentTo} flex items-center justify-center text-white font-bold text-xs shadow-lg ${accentGlow}`}>
            {isVows ? <Camera className="w-4 h-4" /> : <Code2 className="w-4 h-4" />}
          </div>
          <div>
            <span className="font-bold text-sm text-white tracking-tight block">
              {isVows ? 'Vows & Frames' : 'Pixeloce'}
            </span>
            <span className="text-[10px] text-slate-500">by Sagar Dey</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <SocialBar businessSlug={slug} />
          <ThemeToggle />
          <Link
            href="/dashboard"
            className="text-[11px] text-slate-500 hover:text-white flex items-center gap-1 transition-colors"
          >
            Staff Login <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-6xl mx-auto w-full px-6 py-10 lg:py-14 space-y-16 relative z-10">
        {submittedData ? (
          /* ═══ SUCCESS STATE ═══ */
          <div className="max-w-2xl mx-auto">
            <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-emerald-500/20 text-center space-y-6 shadow-2xl">
              <div className="w-16 h-16 bg-emerald-500/15 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/20">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl font-extrabold text-white">Inquiry Received!</h2>
                <p className="text-sm text-slate-400 max-w-md mx-auto">
                  Thank you, <strong className="text-slate-200">{name}</strong>. Our AI has triaged your requirements.
                </p>
              </div>

              {submittedData.aiSummary && (
                <div className="p-4 bg-slate-900/60 rounded-2xl border border-slate-800/50 text-left space-y-1.5 max-w-lg mx-auto">
                  <span className={`text-[11px] font-bold ${accentText} uppercase tracking-wider flex items-center gap-1.5`}>
                    <Sparkles className="w-3.5 h-3.5" /> AI Intent Summary
                  </span>
                  <p className="text-xs text-slate-300 leading-relaxed">{submittedData.aiSummary}</p>
                </div>
              )}

              {/* WhatsApp follow-up CTA */}
              <div className="max-w-md mx-auto">
                <WhatsAppInlineCTA businessSlug={slug} />
              </div>

              <div className="pt-4 flex flex-wrap justify-center gap-3">
                <Link
                  href="/dashboard/inquiries"
                  className={`px-6 py-2.5 ${accentBg} ${accentHover} text-white rounded-xl text-xs font-bold transition-all shadow-md flex items-center gap-2`}
                >
                  <span>View in Staff AI Inbox</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <button
                  onClick={() => { setSubmittedData(null); setMessage(''); }}
                  className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-xl text-xs font-medium border border-slate-800"
                >
                  Submit Another
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* ═══ FORM STATE ═══ */
          <div className="grid lg:grid-cols-5 gap-8 items-start">
            {/* Left column — Hero + Social proof */}
            <div className="lg:col-span-2 space-y-6 lg:sticky lg:top-8">
              <div className="space-y-4">
                <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/60 border ${accentBorder} text-[10px] font-bold ${accentText} uppercase tracking-wider`}>
                  {isVows ? <Camera className="w-3 h-3" /> : <Code2 className="w-3 h-3" />}
                  {isVows ? 'Cinematic Storytelling' : 'Design & Development'}
                </div>
                <h1 className="text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight">
                  {isVows
                    ? <>Let's Create Your Timeless Visual <span className={accentText}>Heirloom</span></>
                    : <>Engineer Your Next Digital <span className={accentText}>Experience</span></>}
                </h1>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {isVows
                    ? 'Tell us about your wedding dates, venue, or portrait shoot ideas. We focus on honest, candid storytelling and heartfelt emotions.'
                    : 'Tell us about your product roadmap and technical requirements. We build pixel-perfect, high-performance digital products.'}
                </p>
              </div>

              {/* Real Client Review Highlight Card */}
              {featuredReview && (
                <div className="glass-panel p-5 rounded-2xl border border-slate-800/60 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      {Array.from({ length: featuredReview.rating }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                      ))}
                    </div>
                    <span className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> Verified Client
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed italic">
                    "{featuredReview.quote.slice(0, 160)}..."
                  </p>
                  <div className="pt-2 border-t border-slate-800/50">
                    <p className="text-xs font-bold text-white">{featuredReview.clientName}</p>
                    <p className="text-[10px] text-slate-500">{featuredReview.roleOrEvent} · {featuredReview.location}</p>
                  </div>
                </div>
              )}

              {/* Service Badges */}
              <div className="flex flex-wrap gap-2 text-[10px]">
                {(isVows
                  ? ['Candid Moments', 'Cinematic Wedding Film', 'Pre-Wedding Sessions', 'Printed Photobooks']
                  : ['Next.js 14', 'TypeScript', 'Design Systems', 'Claude AI Integration']
                ).map((tag) => (
                  <span key={tag} className="px-2.5 py-1 rounded-full bg-slate-900/60 border border-slate-800/50 text-slate-400">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Social Links */}
              <div className="space-y-2">
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Connect with Sagar</p>
                <SocialBar businessSlug={slug} variant="vertical" />
              </div>

              {/* WhatsApp CTA */}
              <WhatsAppInlineCTA businessSlug={slug} />
            </div>

            {/* Right column — Form */}
            <div className="lg:col-span-3">
              <div className="glass-panel p-7 sm:p-8 rounded-3xl border border-slate-800/50 space-y-6 shadow-2xl">
                {/* Form header */}
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    {isVows ? 'Wedding & Cinema Inquiry' : 'Project Discovery Form'}
                  </span>
                  <button
                    type="button"
                    onClick={handlePreFillDemo}
                    className={`text-[11px] font-semibold ${accentText} hover:opacity-80 flex items-center gap-1 px-2.5 py-1 rounded-lg ${isVows ? 'bg-amber-500/10 border border-amber-500/15' : 'bg-indigo-500/10 border border-indigo-500/15'}`}
                  >
                    <Sparkles className="w-3 h-3" /> Demo Fill
                  </button>
                </div>

                {error && (
                  <div className="p-3.5 rounded-xl bg-rose-500/8 border border-rose-500/20 flex items-center gap-2.5 text-xs text-rose-400">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-semibold text-slate-400">Full Name / Organisation</label>
                      <div className="relative">
                        <User className="w-4 h-4 text-slate-600 absolute left-3.5 top-3" />
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder={isVows ? 'Ananya & Siddharth' : 'Alex Thorne (NexaScale)'}
                          className="w-full bg-slate-900/60 border border-slate-800/60 rounded-xl pl-10 pr-3.5 py-2.5 text-xs font-medium text-white placeholder-slate-600 focus:outline-none focus:border-slate-600 transition-colors"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[11px] font-semibold text-slate-400">Email Address</label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-slate-600 absolute left-3.5 top-3" />
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="client@example.com"
                          className="w-full bg-slate-900/60 border border-slate-800/60 rounded-xl pl-10 pr-3.5 py-2.5 text-xs font-medium text-white placeholder-slate-600 focus:outline-none focus:border-slate-600 transition-colors"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-semibold text-slate-400">Phone / WhatsApp</label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-slate-600 absolute left-3.5 top-3" />
                        <input
                          type="text"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98765 43210"
                          className="w-full bg-slate-900/60 border border-slate-800/60 rounded-xl pl-10 pr-3.5 py-2.5 text-xs font-medium text-white placeholder-slate-600 focus:outline-none focus:border-slate-600 transition-colors"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[11px] font-semibold text-slate-400">Estimated Budget (INR)</label>
                      <div className="relative">
                        <IndianRupee className="w-4 h-4 text-slate-600 absolute left-3.5 top-3" />
                        <input
                          type="number"
                          min="0"
                          step="10000"
                          value={estimatedBudget || ''}
                          onChange={(e) => setEstimatedBudget(e.target.value ? Number(e.target.value) : undefined)}
                          placeholder="350000"
                          className="w-full bg-slate-900/60 border border-slate-800/60 rounded-xl pl-10 pr-3.5 py-2.5 text-xs font-medium text-white placeholder-slate-600 focus:outline-none focus:border-slate-600 transition-colors"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-semibold text-slate-400">How did you find us?</label>
                    <div className="grid grid-cols-4 gap-2">
                      {[
                        { value: 'instagram', label: 'Instagram', icon: '📸' },
                        { value: 'referral', label: 'Referral', icon: '🤝' },
                        { value: 'website', label: 'Website', icon: '🌐' },
                        { value: 'direct', label: 'Direct', icon: '📞' },
                      ].map((s) => (
                        <button
                          key={s.value}
                          type="button"
                          onClick={() => setSource(s.value)}
                          className={`py-2 px-2 rounded-xl text-[11px] font-medium border transition-all text-center ${
                            source === s.value
                              ? `${accentBg} text-white border-transparent shadow-md`
                              : 'bg-slate-900/40 border-slate-800/50 text-slate-500 hover:text-slate-300 hover:border-slate-700'
                          }`}
                        >
                          <span className="text-sm block mb-0.5">{s.icon}</span>
                          {s.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-semibold text-slate-400">Project Scope & Details</label>
                    <textarea
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={
                        isVows
                          ? 'Tell us about your wedding venue, dates, guest count, and visual desires...'
                          : 'Describe your frontend stack, sprint deadline, design tokens, and deliverables...'
                      }
                      className="w-full bg-slate-900/60 border border-slate-800/60 rounded-xl p-3.5 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-slate-600 leading-relaxed font-sans transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className={`w-full py-3.5 rounded-xl text-xs font-bold text-white shadow-xl flex items-center justify-center gap-2 transition-all ${accentBg} ${accentHover} ${accentGlow}`}
                  >
                    {isLoading ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <>
                        <Send className="w-4 h-4" /> Send Inquiry & Trigger AI Triage
                      </>
                    )}
                  </button>
                </form>

                <p className="text-[10px] text-slate-600 text-center">
                  Your inquiry is processed by Claude AI for instant triage • We respond within 2-4 hours
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 5 Real Client Reviews Section */}
        <ClientReviewsSection businessSlug={slug} />
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/30 bg-[#0A0F1E]/50 py-6 mt-auto relative z-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4 text-[11px] text-slate-500">
            <span>© {new Date().getFullYear()} Sagar Dey</span>
            <span className="text-slate-700">•</span>
            <a href="https://sagarxded.vercel.app" target="_blank" className="hover:text-white transition-colors">Portfolio</a>
            <span className="text-slate-700">•</span>
            <a href="https://instagram.com/sagarxded" target="_blank" className="hover:text-white transition-colors">Instagram</a>
            <span className="text-slate-700">•</span>
            <a href="https://wa.me/918240620929" target="_blank" className="hover:text-white transition-colors">+91 82406 20929</a>
          </div>
          <p className="text-[10px] text-slate-600">Powered by StudioFlow AI Engine</p>
        </div>
      </footer>

      {/* Floating Widgets */}
      <WhatsAppButton />
      <ChatbotWidget businessSlug={slug} />
    </div>
  );
}

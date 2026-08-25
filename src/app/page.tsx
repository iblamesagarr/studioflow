'use client';

import React from 'react';
import Link from 'next/link';
import {
  Layers,
  Sparkles,
  Kanban,
  Receipt,
  ArrowRight,
  ShieldCheck,
  Zap,
  Bot,
  Building2,
  CheckCircle2,
  Lock,
  ExternalLink,
  Code2,
  Globe,
  Instagram,
  MessageCircle,
  Camera,
  Star,
  Check,
} from 'lucide-react';
import { ChatbotWidget } from '@/components/widgets/ChatbotWidget';
import { WhatsAppButton, WhatsAppInlineCTA } from '@/components/widgets/WhatsAppButton';
import { SocialBar } from '@/components/widgets/SocialBar';
import { ClientReviewsSection } from '@/components/widgets/ClientReviews';
import { ThemeToggle } from '@/components/theme/ThemeToggle';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#060a13] text-slate-100 flex flex-col justify-between selection:bg-indigo-500/30 selection:text-white relative">
      {/* Background Ambient Glow */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-[20%] -left-[10%] w-[65vw] h-[65vw] max-w-[900px] max-h-[900px] rounded-full opacity-[0.08] blur-[120px] bg-indigo-600" />
        <div className="absolute top-[35%] -right-[15%] w-[55vw] h-[55vw] max-w-[800px] max-h-[800px] rounded-full opacity-[0.06] blur-[120px] bg-amber-500" />
        <div className="absolute -bottom-[10%] left-[20%] w-[50vw] h-[50vw] max-w-[700px] max-h-[700px] rounded-full opacity-[0.05] blur-[100px] bg-cyan-500" />
      </div>

      {/* Top Navigation */}
      <header className="border-b border-slate-800/40 bg-[#0A0F1E]/80 backdrop-blur-xl sticky top-0 z-30 px-6 lg:px-12 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 via-indigo-500 to-cyan-400 p-[2px] shadow-lg shadow-indigo-500/20">
            <div className="w-full h-full bg-[#0A0F1E] rounded-[10px] flex items-center justify-center">
              <Layers className="w-5 h-5 text-indigo-400" />
            </div>
          </div>
          <div>
            <span className="font-bold text-base text-white tracking-tight flex items-center gap-2">
              StudioFlow
              <span className="text-[9px] uppercase font-bold tracking-widest px-2 py-0.5 rounded-full bg-indigo-500/15 text-indigo-400 border border-indigo-500/20">
                PRO
              </span>
            </span>
            <span className="text-[10px] text-slate-500">Engineered by Sagar Dey</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden md:block">
            <SocialBar businessSlug="vows-and-frames" />
          </div>
          <ThemeToggle />
          <Link
            href="/login"
            className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-all shadow-lg shadow-indigo-600/20 flex items-center gap-2"
          >
            <span>Staff Portal</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-6 py-16 lg:py-24 space-y-20 relative z-10">
        <div className="text-center space-y-6 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/80 border border-slate-800/80 text-xs text-slate-300 shadow-sm">
            <Bot className="w-4 h-4 text-indigo-400" />
            <span>AI Operations Engine for Sagar Dey's Studios</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-[1.1]">
            Automating High-End <br />
            <span className="bg-gradient-to-r from-amber-400 via-indigo-400 to-cyan-400 bg-clip-text text-transparent">
              Creative & Tech Pipelines
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-400 leading-relaxed max-w-2xl mx-auto">
            From client inquiries on Instagram to Claude-triaged quotes, automated GST invoicing, S3 deliverable vaults, and direct WhatsApp handoffs.
          </p>

          {/* Quick Launch CTA */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/login"
              className="px-8 py-3.5 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white rounded-xl text-sm font-bold shadow-xl shadow-indigo-600/25 flex items-center gap-2.5 transition-all transform hover:-translate-y-0.5"
            >
              <Zap className="w-4 h-4 text-amber-300" /> Open Live StudioFlow (Demo Logins)
            </Link>
            <a
              href="https://sagarxded.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 bg-slate-900/90 hover:bg-slate-800 border border-slate-800 text-slate-300 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 group"
            >
              <Globe className="w-4 h-4 text-amber-400 group-hover:scale-110 transition-transform" />
              <span>Sagar's Portfolio</span>
              <ExternalLink className="w-3 h-3 text-slate-500" />
            </a>
          </div>

          {/* Creator Badges */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
            <a href="https://instagram.com/sagarxded" target="_blank" className="flex items-center gap-1.5 text-pink-400 hover:text-pink-300 transition-colors">
              <span className="font-semibold">Instagram:</span> @sagarxded
            </a>
            <span className="text-slate-700">•</span>
            <a href="https://wa.me/918240620929" target="_blank" className="flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 transition-colors">
              <span className="font-semibold">WhatsApp:</span> +91 82406 20929
            </a>
            <span className="text-slate-700">•</span>
            <span className="text-slate-400">Kolkata, India</span>
          </div>
        </div>

        {/* Multi-Tenant Quick Demo Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Vows & Frames Card */}
          <div className="glass-panel p-8 sm:p-10 rounded-3xl space-y-6 relative overflow-hidden border border-amber-500/20 group hover:border-amber-500/40 transition-all shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500/20 to-amber-600/10 border border-amber-500/30 flex items-center justify-center text-amber-400 font-bold text-lg shadow-inner">
                  <Camera className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-xl text-white">Vows & Frames</h3>
                  <p className="text-xs text-amber-400/90 font-medium">Luxury Destination Wedding & Cinema Studio</p>
                </div>
              </div>
              <span className="text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/20 font-bold">
                Active Tenant
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Tailored for high-ticket destination weddings across India. Features AI lead scoring, 4K ProRes deliverables vault, GST invoicing, and instant WhatsApp handoffs.
            </p>

            <div className="space-y-2 pt-2 border-t border-slate-800/60 text-xs text-slate-300">
              <div className="flex items-center justify-between py-1">
                <span className="text-slate-500">Public Inquiry Page:</span>
                <Link href="/inquire/vows-and-frames" className="text-amber-400 hover:underline flex items-center gap-1 font-medium">
                  /inquire/vows-and-frames <ExternalLink className="w-3 h-3" />
                </Link>
              </div>
              <div className="flex items-center justify-between py-1">
                <span className="text-slate-500">Client Portal Demo:</span>
                <Link href="/portal/portal-vows-ananya-siddharth-2026" className="text-amber-400 hover:underline flex items-center gap-1 font-medium">
                  /portal/ananya-siddharth <ExternalLink className="w-3 h-3" />
                </Link>
              </div>
              <div className="flex items-center justify-between py-1">
                <span className="text-slate-500">Staff Account:</span>
                <span className="font-mono text-slate-300">sagar@vowsandframes.in</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <Link
                href="/inquire/vows-and-frames"
                className="py-3 text-center bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-xl text-xs font-semibold border border-slate-800 transition-all"
              >
                Open Client Form →
              </Link>
              <Link
                href="/login"
                className="py-3 text-center bg-amber-600 hover:bg-amber-500 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-amber-600/20"
              >
                Sign In (Staff) →
              </Link>
            </div>
          </div>

          {/* Pixeloce Card */}
          <div className="glass-panel p-8 sm:p-10 rounded-3xl space-y-6 relative overflow-hidden border border-indigo-500/20 group hover:border-indigo-500/40 transition-all shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-indigo-600/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400 font-bold text-lg shadow-inner">
                  <Code2 className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-xl text-white">Pixeloce</h3>
                  <p className="text-xs text-indigo-400/90 font-medium">Design System & Web Engineering Studio</p>
                </div>
              </div>
              <span className="text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 font-bold">
                Active Tenant
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Built for high-performance frontend contracts and digital startups. Manages sprint pipelines, Figma token deliverables, technical AI proposals, and retainer invoices.
            </p>

            <div className="space-y-2 pt-2 border-t border-slate-800/60 text-xs text-slate-300">
              <div className="flex items-center justify-between py-1">
                <span className="text-slate-500">Public Discovery Page:</span>
                <Link href="/inquire/pixeloce" className="text-indigo-400 hover:underline flex items-center gap-1 font-medium">
                  /inquire/pixeloce <ExternalLink className="w-3 h-3" />
                </Link>
              </div>
              <div className="flex items-center justify-between py-1">
                <span className="text-slate-500">Client Portal Demo:</span>
                <Link href="/portal/portal-pixel-nexascale-2026" className="text-indigo-400 hover:underline flex items-center gap-1 font-medium">
                  /portal/nexascale-ai <ExternalLink className="w-3 h-3" />
                </Link>
              </div>
              <div className="flex items-center justify-between py-1">
                <span className="text-slate-500">Staff Account:</span>
                <span className="font-mono text-slate-300">sagar@pixeloce.com</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <Link
                href="/inquire/pixeloce"
                className="py-3 text-center bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-xl text-xs font-semibold border border-slate-800 transition-all"
              >
                Open Discovery Form →
              </Link>
              <Link
                href="/login"
                className="py-3 text-center bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-indigo-600/20"
              >
                Sign In (Staff) →
              </Link>
            </div>
          </div>
        </div>

        {/* WhatsApp Direct Help */}
        <div className="max-w-2xl mx-auto">
          <WhatsAppInlineCTA businessSlug="vows-and-frames" />
        </div>

        {/* Real Client Reviews Section */}
        <ClientReviewsSection />

        {/* Architecture & Engineering Standards */}
        <section id="architecture" className="space-y-8 pt-6">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold text-white tracking-tight">Full-Stack & Cloud Architecture</h2>
            <p className="text-xs text-slate-500">Engineered to demonstrate production-grade distributed systems</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="glass-panel p-6 rounded-2xl border border-slate-800/60 space-y-3">
              <div className="p-2.5 w-fit rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                <Building2 className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-sm text-white">Multi-Tenant Isolation</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Single database partitioned by strict <code className="text-indigo-300 font-mono">businessId</code> scoping with automated RBAC security guards.
              </p>
            </div>

            <div className="glass-panel p-6 rounded-2xl border border-slate-800/60 space-y-3">
              <div className="p-2.5 w-fit rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
                <Sparkles className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-sm text-white">Claude AI Engine</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Structured JSON lead triage (P1-P5), sentiment parsing, human-in-the-loop reply drafter, and FAQ chatbot matching.
              </p>
            </div>

            <div className="glass-panel p-6 rounded-2xl border border-slate-800/60 space-y-3">
              <div className="p-2.5 w-fit rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <Receipt className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-sm text-white">Invoicing & Razorpay</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Itemized GST calculations, automatic sequential numbering, Razorpay orders, and HMAC SHA-256 verified webhooks.
              </p>
            </div>

            <div className="glass-panel p-6 rounded-2xl border border-slate-800/60 space-y-3">
              <div className="p-2.5 w-fit rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-sm text-white">Secure Client Vault</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Magic token client portal with S3 presigned expiring download URLs and zero-password authentication barrier.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/40 bg-[#0A0F1E]/80 py-8 text-center text-xs text-slate-500 relative z-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} StudioFlow • Engineered by Sagar Dey (Kolkata, India)</p>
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
      <ChatbotWidget businessSlug="vows-and-frames" />
    </div>
  );
}

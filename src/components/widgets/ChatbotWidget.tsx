'use client';

import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, User, ChevronDown, Sparkles } from 'lucide-react';

interface FAQ {
  q: string;
  a: string;
  keywords: string[];
}

const VOWS_FAQS: FAQ[] = [
  {
    q: 'What are your wedding photography packages?',
    a: 'We offer three simple, honest tiers:\n\n• **Standard** (₹1.2L–1.8L) — 1-day wedding & reception, 350+ edited photos, cinematic teaser reel\n• **Luxe Couple** (₹2.2L–3.5L) — 2-day coverage, 600+ photos, cinematic highlight film, photobook\n• **Heritage Complete** (₹4L+) — Pre-wedding session + full 3-day wedding events, 2 cinematographers, luxury album\n\nAll packages include high-res deliverables via our private client portal.',
    keywords: ['package', 'price', 'cost', 'rate', 'budget', 'pricing', 'tier', 'plan'],
  },
  {
    q: 'How do I book a session?',
    a: 'Simple 3-step process:\n\n1. **Submit inquiry** using the form on this page\n2. **Quick conversation** — we\'ll chat about your date, venue, and vision\n3. **Confirm** with a 30% advance to lock your date\n\nOr message us directly on WhatsApp for an immediate response!',
    keywords: ['book', 'reserve', 'schedule', 'date', 'appointment', 'lock', 'advance'],
  },
  {
    q: 'Do you shoot outside Kolkata or travel for events?',
    a: 'Yes! While I am based in Kolkata, I regularly travel for wedding celebrations, pre-wedding couple sessions, and creative portrait shoots across West Bengal and other cities. Let me know your dates and location when inquiring!',
    keywords: ['destination', 'travel', 'outstation', 'outside', 'location', 'city', 'kolkata', 'traveling'],
  },
  {
    q: 'How long does delivery take?',
    a: 'Standard delivery timelines:\n\n• **Sneak peeks** — 48 hours after the event\n• **Full edited gallery** — 3-4 weeks\n• **Cinematic film** — 4-6 weeks\n• **Photobooks** — 6-8 weeks\n\nRush delivery is also available upon request.',
    keywords: ['delivery', 'time', 'when', 'how long', 'turnaround', 'timeline', 'weeks', 'days'],
  },
  {
    q: 'What camera gear do you use?',
    a: 'We shoot with professional high-end gear:\n\n• **Photo & Cinema** — Sony A7IV and Sony A7RV with G-Master prime lenses\n• **Movement** — DJI Ronin 4D gimbal\n• **Aerials** — DJI Mini Pro / Mavic for smooth overhead frames\n• **Audio** — Wireless lavalier microphones for crisp vows and speeches',
    keywords: ['camera', 'gear', 'equipment', 'lens', 'drone', 'tech', 'sony', 'quality'],
  },
  {
    q: 'Can I see your previous work?',
    a: 'Of course! Check out our work:\n\n• **Portfolio** — sagarxded.vercel.app\n• **Instagram** — @sagarxded (latest work & reels)\n\nWe also share client galleries and wedding teasers upon request.',
    keywords: ['portfolio', 'work', 'previous', 'sample', 'gallery', 'show', 'example', 'see'],
  },
  {
    q: 'How can I contact you?',
    a: 'You can reach Sagar Dey via:\n\n• **WhatsApp** — +91 82406 20929 (fastest response)\n• **Instagram** — @sagarxded\n• **Email** — Submit the inquiry form on this page\n\nWe typically reply within a couple of hours.',
    keywords: ['contact', 'reach', 'whatsapp', 'call', 'phone', 'email', 'talk'],
  },
];

const PIXELOCE_FAQS: FAQ[] = [
  {
    q: 'What services does Pixeloce offer?',
    a: 'Pixeloce is a full-stack design & development studio:\n\n• **Web Development** — Next.js, React, TypeScript applications\n• **Design Systems** — Tailwind-based component libraries & design tokens\n• **Brand Identity** — Logo, visual identity, and brand guidelines\n• **UI/UX Design** — Figma prototypes, user research, wireframing\n\nWe focus on high-performance, production-grade digital products.',
    keywords: ['service', 'offer', 'do', 'what', 'provide', 'work'],
  },
  {
    q: 'What are your rates?',
    a: 'Our pricing depends on scope:\n\n• **Landing pages** — ₹30K–80K\n• **Full-stack apps** — ₹1.5L–5L+\n• **Design systems** — ₹80K–2L\n• **Retainer** — ₹50K–1.5L/month\n\nFill out the inquiry form with your project details and we\'ll provide a custom quote within 24 hours.',
    keywords: ['rate', 'price', 'cost', 'budget', 'pricing', 'charge', 'fee', 'quote'],
  },
  {
    q: 'What is your tech stack?',
    a: 'We specialize in the modern React ecosystem:\n\n• **Frontend** — Next.js 14+, React, TypeScript, Tailwind CSS\n• **Backend** — Node.js, Prisma, PostgreSQL, Redis\n• **Cloud** — AWS (S3, Lambda, RDS), Vercel, Railway\n• **AI** — Claude API, OpenAI integration\n• **DevOps** — GitHub Actions, Docker, Terraform',
    keywords: ['tech', 'stack', 'technology', 'framework', 'tool', 'next', 'react'],
  },
  {
    q: 'How long does a project take?',
    a: '• **Landing page** — 1-2 weeks\n• **MVP / Web app** — 4-8 weeks\n• **Full product** — 8-16 weeks\n• **Design system** — 2-4 weeks\n\nWe work in agile sprints with weekly demos.',
    keywords: ['time', 'long', 'duration', 'timeline', 'deadline', 'sprint', 'weeks'],
  },
  {
    q: 'How can I contact Pixeloce?',
    a: 'Reach us via:\n\n• **WhatsApp** — +91 82406 20929\n• **Instagram** — @sagarxded\n• **Portfolio** — sagarxded.vercel.app\n\nOr fill out the inquiry form on this page!',
    keywords: ['contact', 'reach', 'whatsapp', 'call', 'email', 'talk'],
  },
];

function findBestMatch(input: string, faqs: FAQ[]): FAQ | null {
  const lower = input.toLowerCase().trim();
  if (lower.length < 2) return null;

  let bestMatch: FAQ | null = null;
  let bestScore = 0;

  for (const faq of faqs) {
    let score = 0;
    for (const keyword of faq.keywords) {
      if (lower.includes(keyword.toLowerCase())) {
        score += keyword.length;
      }
    }
    const qWords = faq.q.toLowerCase().split(/\s+/);
    for (const w of qWords) {
      if (w.length > 3 && lower.includes(w)) score += 1;
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = faq;
    }
  }

  return bestScore >= 3 ? bestMatch : null;
}

interface Message {
  id: string;
  role: 'bot' | 'user';
  text: string;
  time: string;
}

export function ChatbotWidget({ businessSlug }: { businessSlug: string }) {
  const isVows = businessSlug === 'vows-and-frames';
  const faqs = isVows ? VOWS_FAQS : PIXELOCE_FAQS;

  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'bot',
      text: isVows
        ? "Hi! 👋 I'm Sagar's assistant for Vows & Frames. Ask me about wedding photography, portrait shoots, booking, or turnaround times!"
        : "Hey! 👋 I'm the Pixeloce assistant. Ask me about our web development services, tech stack, pricing, or timelines!",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  useEffect(() => {
    if (isOpen) setTimeout(() => inputRef.current?.focus(), 100);
  }, [isOpen]);

  const handleSend = () => {
    const text = input.trim();
    if (!text) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      role: 'user',
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const match = findBestMatch(text, faqs);
      const botResponse = match
        ? match.a
        : "I'm not completely sure about that! 🤔 You can:\n\n• **WhatsApp Sagar** at +91 82406 20929 for instant help\n• **Browse his portfolio** at sagarxded.vercel.app\n• Or try rephrasing your question!";

      const botMsg: Message = {
        id: `bot-${Date.now()}`,
        role: 'bot',
        text: botResponse,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 700 + Math.random() * 500);
  };

  const handleQuickQ = (q: string) => {
    setInput(q);
    setTimeout(() => {
      const userMsg: Message = {
        id: `user-${Date.now()}`,
        role: 'user',
        text: q,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, userMsg]);
      setIsTyping(true);

      setTimeout(() => {
        const match = findBestMatch(q, faqs);
        const botMsg: Message = {
          id: `bot-${Date.now()}`,
          role: 'bot',
          text: match?.a || "Let me check on that for you!",
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
        setMessages((prev) => [...prev, botMsg]);
        setIsTyping(false);
        setInput('');
      }, 700);
    }, 100);
  };

  const renderText = (text: string) => {
    return text.split('\n').map((line, i) => {
      const rendered = line.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-slate-900 dark:text-white">$1</strong>');
      return (
        <span key={i}>
          <span dangerouslySetInnerHTML={{ __html: rendered }} />
          {i < text.split('\n').length - 1 && <br />}
        </span>
      );
    });
  };

  return (
    <>
      {/* Chat toggle button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className={`fixed bottom-6 right-6 z-[9998] w-14 h-14 rounded-full shadow-2xl flex items-center justify-center transition-all hover:scale-110 group ${
            isVows
              ? 'bg-gradient-to-br from-amber-500 to-amber-600 shadow-amber-500/30'
              : 'bg-gradient-to-br from-indigo-500 to-indigo-600 shadow-indigo-500/30'
          }`}
          aria-label="Open chat"
        >
          <MessageCircle className="w-6 h-6 text-white" />
          <span className={`absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-white dark:border-[#070B14] ${
            isVows ? 'bg-amber-400' : 'bg-indigo-400'
          } status-dot`} />
        </button>
      )}

      {/* Chat window */}
      {isOpen && (
        <div
          className="fixed bottom-6 right-6 z-[9998] w-[380px] max-w-[calc(100vw-2rem)] h-[540px] max-h-[calc(100vh-3rem)] rounded-2xl overflow-hidden shadow-2xl flex flex-col border border-slate-200 dark:border-slate-700/50 bg-white dark:bg-[#0A0F1E]"
          style={{ animation: 'cmdk-dialog-in 0.25s cubic-bezier(0.16, 1, 0.3, 1)' }}
        >
          {/* Header */}
          <div className={`px-5 py-4 flex items-center justify-between shrink-0 ${
            isVows
              ? 'bg-gradient-to-r from-amber-600 to-amber-500'
              : 'bg-gradient-to-r from-indigo-600 to-indigo-500'
          }`}>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">
                  {isVows ? 'Vows & Frames' : 'Pixeloce'} Assistant
                </h3>
                <p className="text-[10px] text-white/80 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-emerald-300 rounded-full" />
                  Instant answers
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-lg hover:bg-white/20 text-white/80 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50 dark:bg-[#0A0F1E]"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2.5 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
              >
                <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 text-xs font-bold mt-0.5 ${
                  msg.role === 'bot'
                    ? `${isVows ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400' : 'bg-indigo-500/15 text-indigo-600 dark:text-indigo-400'}`
                    : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                }`}>
                  {msg.role === 'bot' ? <Bot className="w-3.5 h-3.5" /> : <User className="w-3.5 h-3.5" />}
                </div>
                <div className={`max-w-[80%] px-3.5 py-2.5 rounded-2xl text-[12px] leading-relaxed ${
                  msg.role === 'bot'
                    ? 'bg-white dark:bg-slate-800/80 text-slate-800 dark:text-slate-300 border border-slate-200/80 dark:border-transparent rounded-bl-md shadow-2xs'
                    : `${isVows ? 'bg-amber-600' : 'bg-indigo-600'} text-white rounded-br-md shadow-2xs`
                }`}>
                  {renderText(msg.text)}
                  <p className={`text-[9px] mt-1.5 ${msg.role === 'bot' ? 'text-slate-400 dark:text-slate-600' : 'text-white/70'}`}>
                    {msg.time}
                  </p>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-2.5">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                  isVows ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400' : 'bg-indigo-500/15 text-indigo-600 dark:text-indigo-400'
                }`}>
                  <Bot className="w-3.5 h-3.5" />
                </div>
                <div className="bg-white dark:bg-slate-800/80 border border-slate-200/80 dark:border-transparent px-4 py-3 rounded-2xl rounded-bl-md shadow-2xs">
                  <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 bg-slate-400 dark:bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 bg-slate-400 dark:bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 bg-slate-400 dark:bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}

            {/* Quick questions */}
            {messages.length <= 1 && (
              <div className="space-y-1.5 pt-2">
                <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider px-1">Common Questions</p>
                {faqs.slice(0, 4).map((faq, i) => (
                  <button
                    key={i}
                    onClick={() => handleQuickQ(faq.q)}
                    className="w-full text-left px-3 py-2 rounded-xl bg-white dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800/60 text-[11px] text-slate-700 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/70 hover:border-slate-300 dark:hover:border-slate-700 transition-all shadow-2xs"
                  >
                    {faq.q}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-3 bg-white dark:bg-[#0C1222] border-t border-slate-200 dark:border-slate-800/60 shrink-0">
            <div className="flex items-center gap-2">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask about dates, pricing, portfolio..."
                className="flex-1 bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800/60 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-indigo-500/50"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim()}
                className={`p-2.5 rounded-xl transition-all ${
                  input.trim()
                    ? `${isVows ? 'bg-amber-600 hover:bg-amber-500' : 'bg-indigo-600 hover:bg-indigo-500'} text-white shadow-xs`
                    : 'bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-500'
                }`}
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
            <p className="text-[9px] text-slate-500 text-center mt-2">
              StudioFlow Assistant • <a href="https://wa.me/918240620929" target="_blank" className={`${isVows ? 'text-amber-600 dark:text-amber-500' : 'text-indigo-600 dark:text-indigo-400'} hover:underline font-medium`}>Chat on WhatsApp</a> for live help
            </p>
          </div>
        </div>
      )}
    </>
  );
}

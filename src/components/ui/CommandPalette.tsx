'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useRouter } from 'next/navigation';
import {
  Search,
  LayoutDashboard,
  Sparkles,
  Kanban,
  Receipt,
  Users,
  ExternalLink,
  ArrowRight,
  Command,
  CornerDownLeft,
} from 'lucide-react';

interface CommandItem {
  id: string;
  label: string;
  description?: string;
  icon: React.ElementType;
  href?: string;
  action?: () => void;
  category: string;
}

export function CommandPalette() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items: CommandItem[] = [
    { id: 'dashboard', label: 'Go to Executive Overview', icon: LayoutDashboard, href: '/dashboard', category: 'Navigation' },
    { id: 'inquiries', label: 'Open AI Triage Inbox', icon: Sparkles, href: '/dashboard/inquiries', category: 'Navigation' },
    { id: 'bookings', label: 'Open Bookings Pipeline', icon: Kanban, href: '/dashboard/bookings', category: 'Navigation' },
    { id: 'invoices', label: 'Open Invoices & Revenue', icon: Receipt, href: '/dashboard/invoices', category: 'Navigation' },
    { id: 'clients', label: 'Open Client Directory', icon: Users, href: '/dashboard/clients', category: 'Navigation' },
    { id: 'inquire-vf', label: 'Public Inquiry: Vows & Frames', icon: ExternalLink, href: '/inquire/vows-and-frames', category: 'External' },
    { id: 'inquire-px', label: 'Public Inquiry: Pixeloce', icon: ExternalLink, href: '/inquire/pixeloce', category: 'External' },
    { id: 'portal-vf', label: 'Client Portal: Ananya & Siddharth', icon: ExternalLink, href: '/portal/portal-vows-ananya-siddharth-2026', category: 'External' },
    { id: 'portal-px', label: 'Client Portal: NexaScale AI', icon: ExternalLink, href: '/portal/portal-pixel-nexascale-2026', category: 'External' },
  ];

  const filtered = items.filter(
    (item) =>
      item.label.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase())
  );

  const grouped = filtered.reduce<Record<string, CommandItem[]>>((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {});

  // Keyboard shortcut: Ctrl+K / Cmd+K
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
        setQuery('');
        setSelectedIndex(0);
      }
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, []);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const executeItem = useCallback(
    (item: CommandItem) => {
      setIsOpen(false);
      if (item.href) router.push(item.href);
      if (item.action) item.action();
    },
    [router]
  );

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((i) => Math.min(i + 1, filtered.length - 1));
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((i) => Math.max(i - 1, 0));
    }
    if (e.key === 'Enter' && filtered[selectedIndex]) {
      executeItem(filtered[selectedIndex]);
    }
  };

  if (!isOpen) return null;

  let flatIndex = -1;

  return (
    <>
      <div className="cmdk-overlay" onClick={() => setIsOpen(false)} />
      <div className="cmdk-dialog">
        <div className="glass-panel rounded-2xl border border-slate-700/80 shadow-2xl overflow-hidden">
          {/* Search Input */}
          <div className="flex items-center gap-3 px-5 py-4 border-b border-slate-800/80">
            <Search className="w-5 h-5 text-slate-400 shrink-0" />
            <input
              ref={inputRef}
              type="text"
              placeholder="Search pages, clients, or actions..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none"
            />
            <kbd className="hidden sm:inline-flex items-center gap-0.5 px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-[10px] font-mono text-slate-400">
              ESC
            </kbd>
          </div>

          {/* Results */}
          <div className="max-h-[360px] overflow-y-auto py-2">
            {Object.entries(grouped).map(([category, categoryItems]) => (
              <div key={category}>
                <p className="px-5 py-1.5 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                  {category}
                </p>
                {categoryItems.map((item) => {
                  flatIndex++;
                  const isActive = flatIndex === selectedIndex;
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => executeItem(item)}
                      className={`w-full flex items-center gap-3 px-5 py-2.5 text-left text-xs transition-all ${
                        isActive
                          ? 'bg-indigo-600/15 text-white'
                          : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
                      }`}
                    >
                      <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-indigo-400' : 'text-slate-500'}`} />
                      <span className="flex-1 font-medium">{item.label}</span>
                      {isActive && (
                        <div className="flex items-center gap-1 text-[10px] text-slate-500">
                          <CornerDownLeft className="w-3 h-3" /> Enter
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            ))}

            {filtered.length === 0 && (
              <div className="text-center py-10 text-xs text-slate-500">
                No results for "{query}"
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="px-5 py-2.5 border-t border-slate-800/80 flex items-center justify-between text-[10px] text-slate-500">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1"><kbd className="px-1 py-0.5 rounded bg-slate-800 border border-slate-700 font-mono">↑↓</kbd> Navigate</span>
              <span className="flex items-center gap-1"><kbd className="px-1 py-0.5 rounded bg-slate-800 border border-slate-700 font-mono">↵</kbd> Open</span>
              <span className="flex items-center gap-1"><kbd className="px-1 py-0.5 rounded bg-slate-800 border border-slate-700 font-mono">esc</kbd> Close</span>
            </div>
            <span className="font-mono text-indigo-400">StudioFlow</span>
          </div>
        </div>
      </div>
    </>
  );
}

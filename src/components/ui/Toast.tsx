'use client';

import React, { createContext, useContext, useState, useCallback, useRef, useEffect } from 'react';

type ToastType = 'success' | 'error' | 'info' | 'warning';

interface Toast {
  id: string;
  type: ToastType;
  title: string;
  message?: string;
  duration?: number;
}

interface ToastContextType {
  toasts: Toast[];
  addToast: (toast: Omit<Toast, 'id'>) => void;
  removeToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextType>({
  toasts: [],
  addToast: () => {},
  removeToast: () => {},
});

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const timersRef = useRef<Map<string, NodeJS.Timeout>>(new Map());

  const removeToast = useCallback((id: string) => {
    const timer = timersRef.current.get(id);
    if (timer) clearTimeout(timer);
    timersRef.current.delete(id);
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    (toast: Omit<Toast, 'id'>) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      const duration = toast.duration ?? 4000;
      setToasts((prev) => [...prev.slice(-4), { ...toast, id }]);
      const timer = setTimeout(() => removeToast(id), duration);
      timersRef.current.set(id, timer);
    },
    [removeToast]
  );

  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast }}>
      {children}
      <ToastContainer toasts={toasts} onDismiss={removeToast} />
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}

const iconMap: Record<ToastType, string> = {
  success: '✓',
  error: '✕',
  info: 'ℹ',
  warning: '⚠',
};

const colorMap: Record<ToastType, string> = {
  success: 'border-emerald-500/40 bg-emerald-500/10',
  error: 'border-rose-500/40 bg-rose-500/10',
  info: 'border-indigo-500/40 bg-indigo-500/10',
  warning: 'border-amber-500/40 bg-amber-500/10',
};

const iconColorMap: Record<ToastType, string> = {
  success: 'text-emerald-400 bg-emerald-500/20',
  error: 'text-rose-400 bg-rose-500/20',
  info: 'text-indigo-400 bg-indigo-500/20',
  warning: 'text-amber-400 bg-amber-500/20',
};

function ToastContainer({ toasts, onDismiss }: { toasts: Toast[]; onDismiss: (id: string) => void }) {
  return (
    <div className="fixed top-5 right-5 z-[9999] flex flex-col gap-2.5 pointer-events-none max-w-sm w-full">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`toast-enter pointer-events-auto glass-panel px-4 py-3 rounded-xl border ${colorMap[toast.type]} flex items-start gap-3 shadow-2xl cursor-pointer group`}
          onClick={() => onDismiss(toast.id)}
        >
          <div className={`w-7 h-7 rounded-lg ${iconColorMap[toast.type]} flex items-center justify-center font-bold text-sm shrink-0 mt-0.5`}>
            {iconMap[toast.type]}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-white leading-snug">{toast.title}</p>
            {toast.message && (
              <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">{toast.message}</p>
            )}
          </div>
          <button className="text-slate-500 hover:text-slate-300 text-xs mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
            ✕
          </button>
        </div>
      ))}
    </div>
  );
}

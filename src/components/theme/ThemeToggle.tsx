'use client';

import React from 'react';
import { useTheme } from './ThemeProvider';
import { Sun, Moon } from 'lucide-react';

interface ThemeToggleProps {
  className?: string;
  showLabel?: boolean;
}

export function ThemeToggle({ className, showLabel = false }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      onClick={toggleTheme}
      type="button"
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      className={`relative inline-flex items-center gap-2 p-2 rounded-xl transition-all duration-300 group ${
        isDark
          ? 'bg-slate-900/80 hover:bg-slate-800 text-amber-400 border border-slate-800/80 hover:border-slate-700 shadow-sm'
          : 'bg-slate-100 hover:bg-slate-200 text-indigo-600 border border-slate-200 shadow-sm'
      } ${className || ''}`}
    >
      <div className="relative w-4 h-4 overflow-hidden">
        {/* Sun Icon */}
        <Sun
          className={`w-4 h-4 absolute inset-0 transition-all duration-500 transform ${
            isDark
              ? 'opacity-100 rotate-0 scale-100 text-amber-400'
              : 'opacity-0 -rotate-90 scale-50 text-amber-500'
          }`}
        />
        {/* Moon Icon */}
        <Moon
          className={`w-4 h-4 absolute inset-0 transition-all duration-500 transform ${
            isDark
              ? 'opacity-0 rotate-90 scale-50 text-indigo-300'
              : 'opacity-100 rotate-0 scale-100 text-indigo-600'
          }`}
        />
      </div>

      {showLabel && (
        <span className="text-xs font-semibold select-none">
          {isDark ? 'Dark Mode' : 'Light Mode'}
        </span>
      )}
    </button>
  );
}

// Compact pill toggle for headers
export function HeaderThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      onClick={toggleTheme}
      type="button"
      className="relative p-2 rounded-xl bg-slate-900/70 dark:bg-slate-900/80 border border-slate-800/70 hover:border-slate-700 text-slate-300 dark:text-slate-300 hover:text-white transition-all shadow-xs"
      title={`Switch to ${isDark ? 'Light' : 'Dark'} Theme`}
    >
      {isDark ? (
        <Sun className="w-4 h-4 text-amber-400 animate-in fade-in zoom-in duration-300" />
      ) : (
        <Moon className="w-4 h-4 text-indigo-400 animate-in fade-in zoom-in duration-300" />
      )}
    </button>
  );
}

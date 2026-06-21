'use client';

import { Moon, Sun, CalendarDays } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

export function TopBar() {
  const { theme, toggle } = useTheme();

  return (
    <header
      className="sticky top-0 z-30 flex items-center justify-between px-4 py-3 border-b"
      style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
    >
      <div className="flex items-center gap-2">
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center text-white"
          style={{ background: 'linear-gradient(135deg,#15B97B,#23C3B6)' }}
        >
          <CalendarDays size={18} />
        </div>
        <span
          className="font-bold text-sm"
          style={{ fontFamily: 'var(--font-poppins)', color: 'var(--text)' }}
        >
          Smart Routine Hub
        </span>
      </div>

      <button
        onClick={toggle}
        aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        className="w-9 h-9 rounded-xl flex items-center justify-center transition-colors hover:opacity-80"
        style={{ background: 'var(--bg)', color: 'var(--muted)' }}
      >
        {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
      </button>
    </header>
  );
}

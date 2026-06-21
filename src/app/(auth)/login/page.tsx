'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { CalendarDays, Eye, EyeOff, LogIn } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError('Please enter both email and password.');
      return;
    }
    setError('');
    setLoading(true);
    await login(email, password);
    router.replace('/');
  };

  return (
    <div
      className="min-h-dvh flex flex-col items-center justify-center p-4"
      style={{ background: 'var(--bg)' }}
    >
      <div
        className="w-full max-w-sm rounded-3xl shadow-xl p-8"
        style={{ background: 'var(--surface)' }}
      >
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center text-white mb-4 shadow-lg"
            style={{ background: 'linear-gradient(135deg,#15B97B,#23C3B6,#36B4E6)' }}
          >
            <CalendarDays size={32} />
          </div>
          <h1
            className="text-2xl font-bold text-center"
            style={{ fontFamily: 'var(--font-poppins)', color: 'var(--text)' }}
          >
            Smart Routine Hub
          </h1>
          <p className="text-sm text-center mt-1" style={{ color: 'var(--muted)' }}>
            Welcome back! Sign in to continue.
          </p>
        </div>

        {/* Demo hint */}
        <div
          className="rounded-xl px-4 py-3 mb-6 text-xs flex items-start gap-2"
          style={{ background: 'rgba(22,196,127,0.1)', color: '#16C47F' }}
        >
          <span className="font-bold mt-0.5">Demo:</span>
          <span style={{ color: 'var(--muted)' }}>Enter any email and password to log in as the demo teacher.</span>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label
              htmlFor="email"
              className="block text-xs font-semibold mb-1.5"
              style={{ color: 'var(--text)' }}
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="teacher@hub.edu"
              className="w-full rounded-xl px-4 py-3 text-sm border outline-none transition-all"
              style={{
                background: 'var(--bg)',
                color: 'var(--text)',
                borderColor: 'var(--border)',
              }}
              onFocus={e => (e.currentTarget.style.borderColor = '#16C47F')}
              onBlur={e => (e.currentTarget.style.borderColor = 'var(--border)')}
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-xs font-semibold mb-1.5"
              style={{ color: 'var(--text)' }}
            >
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPw ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl px-4 py-3 pr-11 text-sm border outline-none transition-all"
                style={{
                  background: 'var(--bg)',
                  color: 'var(--text)',
                  borderColor: 'var(--border)',
                }}
                onFocus={e => (e.currentTarget.style.borderColor = '#16C47F')}
                onBlur={e => (e.currentTarget.style.borderColor = 'var(--border)')}
              />
              <button
                type="button"
                onClick={() => setShowPw(p => !p)}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1"
                style={{ color: 'var(--muted)' }}
                aria-label={showPw ? 'Hide password' : 'Show password'}
              >
                {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {error && (
            <p className="text-xs text-red-500 text-center">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-xl text-white font-bold text-sm flex items-center justify-center gap-2 transition-opacity disabled:opacity-70"
            style={{ background: 'linear-gradient(100deg,#15B97B,#23C3B6,#36B4E6)' }}
          >
            <LogIn size={16} />
            {loading ? 'Signing in…' : 'Log in'}
          </button>
        </form>
      </div>
    </div>
  );
}

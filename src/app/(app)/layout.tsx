'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { TopBar } from '@/components/TopBar';
import { BottomNav } from '@/components/BottomNav';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { teacher, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !teacher) {
      router.replace('/login');
    }
  }, [teacher, loading, router]);

  if (loading || !teacher) {
    return (
      <div
        className="min-h-dvh flex items-center justify-center"
        style={{ background: 'var(--bg)' }}
      >
        <div
          className="w-10 h-10 rounded-full border-4 border-t-transparent animate-spin"
          style={{ borderColor: 'var(--border)', borderTopColor: '#16C47F' }}
        />
      </div>
    );
  }

  return (
    <div className="min-h-dvh flex flex-col" style={{ background: 'var(--bg)' }}>
      <TopBar />
      <main className="flex-1 w-full max-w-lg mx-auto pb-24 px-4 pt-4">
        {children}
      </main>
      <BottomNav />
    </div>
  );
}

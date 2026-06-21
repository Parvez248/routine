'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Calendar, Users, BookOpen, Bell } from 'lucide-react';

const NAV_ITEMS = [
  { href: '/', icon: Home, label: 'Home' },
  { href: '/routine', icon: Calendar, label: 'Routine' },
  { href: '/student', icon: Users, label: 'Student' },
  { href: '/library', icon: BookOpen, label: 'Library' },
  { href: '/alerts', icon: Bell, label: 'Alerts' },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-30 border-t"
      style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
    >
      <div className="max-w-lg mx-auto flex items-center justify-around px-2 py-2">
        {NAV_ITEMS.map(({ href, icon: Icon, label }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className="flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-all"
              style={{ color: active ? '#16C47F' : 'var(--muted)' }}
              aria-current={active ? 'page' : undefined}
            >
              {active ? (
                <span
                  className="flex items-center justify-center w-10 h-6 rounded-full"
                  style={{ background: 'rgba(22,196,127,0.15)' }}
                >
                  <Icon size={16} />
                </span>
              ) : (
                <Icon size={18} />
              )}
              <span className={`text-[10px] font-medium ${active ? 'font-semibold' : ''}`}>
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

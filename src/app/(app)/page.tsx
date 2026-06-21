'use client';

import { useState } from 'react';
import { Plus, Megaphone, LogOut, CalendarDays, Clock, BookOpen, LayoutGrid, List, RotateCcw } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useClasses } from '@/context/ClassesContext';
import { useToast } from '@/context/ToastContext';
import { ClassCard } from '@/components/ClassCard';
import { StatCard } from '@/components/StatCard';
import { computeStats } from '@/lib/stats';
import { PROGRAMS, SEMESTERS, DAYS_OF_WEEK, ROOMS } from '@/data/seed';
import type { MyClass } from '@/lib/types';

export default function DashboardPage() {
  const { teacher, logout } = useAuth();
  const { classes, deleteClass } = useClasses();
  const { showToast } = useToast();
  const router = useRouter();

  const [filterSemester, setFilterSemester] = useState('');
  const [filterProgram, setFilterProgram] = useState('');
  const [filterRoom, setFilterRoom] = useState('');
  const [filterDay, setFilterDay] = useState('');
  const [view, setView] = useState<'grid' | 'list'>('grid');

  const stats = computeStats(classes);

  const filtered = classes.filter(c => {
    if (filterSemester && c.semester !== filterSemester) return false;
    if (filterProgram && c.program !== filterProgram) return false;
    if (filterRoom && c.room !== filterRoom) return false;
    if (filterDay && c.day !== filterDay) return false;
    return true;
  });

  const handleLogout = () => {
    logout();
    router.replace('/login');
  };

  const handleDelete = (id: string) => {
    deleteClass(id);
    showToast('Class deleted');
  };

  const resetFilters = () => {
    setFilterSemester('');
    setFilterProgram('');
    setFilterRoom('');
    setFilterDay('');
  };

  const hasFilters = filterSemester || filterProgram || filterRoom || filterDay;

  return (
    <div className="flex flex-col gap-5">
      {/* Welcome banner */}
      <div
        className="relative rounded-3xl p-5 overflow-hidden"
        style={{ background: 'linear-gradient(100deg,#15B97B,#23C3B6,#36B4E6)' }}
      >
        {/* dot pattern texture */}
        <DotPattern />

        <div className="relative z-10 flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <p className="text-white/80 text-xs font-medium mb-0.5">Welcome back,</p>
            <h2
              className="text-white text-xl font-bold leading-tight"
              style={{ fontFamily: 'var(--font-poppins)' }}
            >
              {teacher?.name}
            </h2>
            <p className="text-white/75 text-xs mt-1">
              {teacher?.role} • {teacher?.department}
            </p>
          </div>

          {/* Action buttons */}
          <div className="flex flex-col gap-2 flex-shrink-0">
            <Link
              href="/add-class"
              className="w-9 h-9 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-colors"
              aria-label="Add class"
            >
              <Plus size={18} />
            </Link>
            <button
              className="w-9 h-9 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-colors"
              aria-label="Announcements"
              onClick={() => showToast('Announcements coming soon', 'info')}
            >
              <Megaphone size={16} />
            </button>
            <button
              className="w-9 h-9 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-colors"
              aria-label="Logout"
              onClick={handleLogout}
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Stat cards */}
      <div className="flex gap-3">
        <StatCard
          label="Today"
          value={stats.todayCount}
          gradient="linear-gradient(135deg,#EC4899,#F472B6)"
          icon={<CalendarDays size={18} />}
        />
        <StatCard
          label="This Week"
          value={stats.weekCount}
          gradient="linear-gradient(135deg,#3B82F6,#22D3EE)"
          icon={<Clock size={18} />}
        />
        <StatCard
          label="Courses"
          value={stats.courseCount}
          gradient="linear-gradient(135deg,#10B981,#34D399)"
          icon={<BookOpen size={18} />}
        />
      </div>

      {/* Filter card */}
      <div className="rounded-2xl p-4 shadow-sm" style={{ background: 'var(--surface)' }}>
        <h3
          className="font-semibold text-sm mb-3"
          style={{ fontFamily: 'var(--font-poppins)', color: 'var(--text)' }}
        >
          Filter Classes
        </h3>
        <div className="grid grid-cols-2 gap-2">
          <Select
            value={filterSemester}
            onChange={setFilterSemester}
            placeholder="All Semesters"
            options={SEMESTERS}
          />
          <Select
            value={filterProgram}
            onChange={setFilterProgram}
            placeholder="All Programs"
            options={PROGRAMS}
          />
          <Select
            value={filterRoom}
            onChange={setFilterRoom}
            placeholder="All Rooms"
            options={ROOMS.map(r => r.name)}
          />
          <Select
            value={filterDay}
            onChange={setFilterDay}
            placeholder="All Days"
            options={DAYS_OF_WEEK}
          />
        </div>
        <div className="flex items-center justify-between mt-3">
          <p className="text-xs" style={{ color: 'var(--muted)' }}>
            Showing <strong style={{ color: 'var(--text)' }}>{filtered.length}</strong> class{filtered.length !== 1 ? 'es' : ''}
          </p>
          {hasFilters && (
            <button
              onClick={resetFilters}
              className="flex items-center gap-1 text-xs font-medium"
              style={{ color: '#16C47F' }}
            >
              <RotateCcw size={11} />
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* Your Classes */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3
            className="font-bold text-base"
            style={{ fontFamily: 'var(--font-poppins)', color: 'var(--text)' }}
          >
            Your Classes
          </h3>
          <div
            className="flex items-center rounded-xl overflow-hidden border"
            style={{ borderColor: 'var(--border)' }}
          >
            <ViewToggleBtn active={view === 'grid'} onClick={() => setView('grid')} aria-label="Grid view">
              <LayoutGrid size={14} />
            </ViewToggleBtn>
            <ViewToggleBtn active={view === 'list'} onClick={() => setView('list')} aria-label="List view">
              <List size={14} />
            </ViewToggleBtn>
          </div>
        </div>

        {filtered.length === 0 ? (
          <EmptyState hasFilters={!!hasFilters} />
        ) : view === 'grid' ? (
          <div className="grid grid-cols-2 gap-3">
            {filtered.map(cls => (
              <ClassCard
                key={cls.id}
                cls={cls}
                view="grid"
                onDelete={handleDelete}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {filtered.map(cls => (
              <ClassCard
                key={cls.id}
                cls={cls}
                view="list"
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function Select({
  value,
  onChange,
  placeholder,
  options,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  options: string[];
}) {
  return (
    <select
      value={value}
      onChange={e => onChange(e.target.value)}
      className="rounded-xl px-3 py-2.5 text-xs border outline-none w-full appearance-none cursor-pointer"
      style={{
        background: 'var(--bg)',
        color: value ? 'var(--text)' : 'var(--muted)',
        borderColor: 'var(--border)',
      }}
    >
      <option value="">{placeholder}</option>
      {options.map(o => (
        <option key={o} value={o}>{o}</option>
      ))}
    </select>
  );
}

function ViewToggleBtn({
  active,
  onClick,
  children,
  ...rest
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  'aria-label'?: string;
}) {
  return (
    <button
      onClick={onClick}
      className="px-2.5 py-1.5 transition-colors"
      style={{
        background: active ? '#16C47F' : 'var(--surface)',
        color: active ? '#fff' : 'var(--muted)',
      }}
      {...rest}
    >
      {children}
    </button>
  );
}

function EmptyState({ hasFilters }: { hasFilters: boolean }) {
  return (
    <div
      className="rounded-2xl flex flex-col items-center justify-center py-12 gap-3"
      style={{ background: 'var(--surface)' }}
    >
      <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center"
        style={{ background: 'rgba(22,196,127,0.1)' }}
      >
        <CalendarDays size={28} style={{ color: '#16C47F' }} />
      </div>
      <p className="font-semibold text-sm" style={{ color: 'var(--text)' }}>
        {hasFilters ? 'No classes match your filters' : 'No classes yet'}
      </p>
      <p className="text-xs text-center max-w-xs" style={{ color: 'var(--muted)' }}>
        {hasFilters
          ? 'Try adjusting your filters or reset them.'
          : 'Add your first class to get started.'}
      </p>
      {!hasFilters && (
        <Link
          href="/add-class"
          className="mt-1 px-5 py-2.5 rounded-xl text-white text-sm font-semibold"
          style={{ background: 'linear-gradient(100deg,#15B97B,#23C3B6,#36B4E6)' }}
        >
          Add Class
        </Link>
      )}
    </div>
  );
}

function DotPattern() {
  return (
    <div
      className="absolute inset-0 opacity-10"
      style={{
        backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
        backgroundSize: '20px 20px',
      }}
    />
  );
}

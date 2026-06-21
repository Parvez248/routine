'use client';

import { Calendar, Clock, MapPin, GraduationCap, Trash2, Edit2 } from 'lucide-react';
import { Badge } from './Badge';
import type { MyClass } from '@/lib/types';

interface ClassCardProps {
  cls: MyClass;
  view?: 'grid' | 'list';
  onDelete?: (id: string) => void;
  onEdit?: (cls: MyClass) => void;
}

export function ClassCard({ cls, view = 'grid', onDelete, onEdit }: ClassCardProps) {
  const isTheory = cls.type === 'Theory';

  if (view === 'list') {
    return (
      <div
        className="flex items-center gap-3 px-4 py-3 rounded-xl border"
        style={{
          background: 'var(--surface)',
          borderColor: 'var(--border)',
        }}
      >
        <div
          className="w-1 self-stretch rounded-full flex-shrink-0"
          style={{ background: isTheory ? 'linear-gradient(180deg,#10B981,#14B8A6)' : 'linear-gradient(180deg,#F59E0B,#F97316)' }}
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-bold text-sm" style={{ color: 'var(--text)' }}>{cls.courseCode}</span>
            <Badge type={cls.type} size="sm" />
          </div>
          <p className="text-xs truncate" style={{ color: 'var(--muted)' }}>{cls.courseName}</p>
        </div>
        <div className="hidden sm:flex items-center gap-4 text-xs" style={{ color: 'var(--muted)' }}>
          <span className="flex items-center gap-1"><Calendar size={11} />{cls.day.slice(0, 3)}</span>
          <span className="flex items-center gap-1"><Clock size={11} />{cls.startTime}</span>
          <span className="flex items-center gap-1"><MapPin size={11} />R-{cls.room}</span>
        </div>
        <div className="flex items-center gap-1 flex-shrink-0">
          {onEdit && (
            <button
              onClick={() => onEdit(cls)}
              aria-label="Edit class"
              className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              style={{ color: 'var(--muted)' }}
            >
              <Edit2 size={14} />
            </button>
          )}
          {onDelete && (
            <button
              onClick={() => onDelete(cls.id)}
              aria-label="Delete class"
              className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors text-red-500"
            >
              <Trash2 size={14} />
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      className="rounded-2xl p-4 shadow-sm relative overflow-hidden"
      style={{
        background: isTheory ? 'var(--theory-tint, #E9FBF3)' : 'var(--lab-tint, #FEF4E2)',
      }}
    >
      {/* colored top bar */}
      <div
        className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
        style={{ background: isTheory ? 'linear-gradient(90deg,#10B981,#14B8A6)' : 'linear-gradient(90deg,#F59E0B,#F97316)' }}
      />

      {/* header */}
      <div className="flex items-start justify-between mt-1 mb-1">
        <div className="flex items-center gap-2">
          <span className="font-bold text-sm" style={{ fontFamily: 'var(--font-poppins)', color: 'var(--text)' }}>
            {cls.courseCode}
          </span>
          <Badge type={cls.type} size="sm" />
        </div>
        <div className="flex items-center gap-1">
          {onEdit && (
            <button
              onClick={() => onEdit(cls)}
              aria-label="Edit class"
              className="p-1 rounded-lg hover:bg-white/60 transition-colors"
              style={{ color: 'var(--muted)' }}
            >
              <Edit2 size={13} />
            </button>
          )}
          {onDelete && (
            <button
              onClick={() => onDelete(cls.id)}
              aria-label="Delete class"
              className="p-1 rounded-lg hover:bg-red-50 transition-colors text-red-500"
            >
              <Trash2 size={13} />
            </button>
          )}
        </div>
      </div>

      <p className="text-xs mb-3 leading-tight" style={{ color: 'var(--muted)' }}>{cls.courseName}</p>

      {/* chips 2x2 grid */}
      <div className="grid grid-cols-2 gap-1.5">
        <Chip icon={<Calendar size={11} />} label={cls.day} />
        <Chip icon={<Clock size={11} />} label={cls.startTime} />
        <Chip icon={<MapPin size={11} />} label={`Room ${cls.room}`} />
        <Chip icon={<GraduationCap size={11} />} label={cls.sectionLabel ?? cls.semester} />
      </div>
    </div>
  );
}

function Chip({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div
      className="flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-medium"
      style={{ background: 'rgba(255,255,255,0.7)', color: 'var(--muted)' }}
    >
      {icon}
      <span className="truncate">{label}</span>
    </div>
  );
}

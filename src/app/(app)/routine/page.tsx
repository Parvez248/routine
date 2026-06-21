'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp, Info } from 'lucide-react';
import routineData from '@/data/routine-data.json';
import type { RoutineSession, TimeSlot } from '@/lib/types';

const sessions = routineData.sessions as RoutineSession[];
const timeSlots = routineData.timeSlots as TimeSlot[];
const teachers = routineData.teachers as Record<string, string>;
const days = routineData.days as string[];

const DAY_FULL: Record<string, string> = {
  Sat: 'Saturday', Sun: 'Sunday', Mon: 'Monday', Tues: 'Tuesday', Wed: 'Wednesday',
};

function resolveTeacher(initials: string): string {
  return teachers[initials] ?? initials;
}

interface GroupKey { batch: string; semester: string; section: string | null }

function groupSessions(daySessions: RoutineSession[]): { key: GroupKey; sessions: RoutineSession[] }[] {
  const map = new Map<string, { key: GroupKey; sessions: RoutineSession[] }>();
  for (const s of daySessions) {
    const k = `${s.batch}__${s.semester}__${s.section ?? '__all'}`;
    if (!map.has(k)) {
      map.set(k, { key: { batch: s.batch, semester: s.semester, section: s.section }, sessions: [] });
    }
    map.get(k)!.sessions.push(s);
  }
  return Array.from(map.values());
}

export default function RoutinePage() {
  const [filterDay, setFilterDay] = useState('');
  const [filterBatch, setFilterBatch] = useState('');
  const [openDays, setOpenDays] = useState<Set<string>>(new Set(days));
  const [showLegend, setShowLegend] = useState(false);

  const batches = [...new Set(sessions.map(s => s.batch))].sort();

  const filteredSessions = sessions.filter(s => {
    if (filterDay && s.day !== filterDay) return false;
    if (filterBatch && s.batch !== filterBatch) return false;
    return true;
  });

  const toggleDay = (day: string) => {
    setOpenDays(prev => {
      const next = new Set(prev);
      if (next.has(day)) next.delete(day);
      else next.add(day);
      return next;
    });
  };

  const activeDays = filterDay ? [filterDay] : days;

  return (
    <div className="flex flex-col gap-4">
      {/* Header */}
      <div className="rounded-2xl p-4 text-white" style={{ background: 'linear-gradient(100deg,#15B97B,#23C3B6,#36B4E6)' }}>
        <p className="text-xs text-white/70">{routineData.university}</p>
        <h1 className="font-bold text-base mt-0.5" style={{ fontFamily: 'var(--font-poppins)' }}>
          {routineData.department}
        </h1>
        <p className="text-sm text-white/90 mt-1">{routineData.title}</p>
        <p className="text-xs text-white/70 mt-0.5">Effective: {routineData.effectiveDate}</p>
        <div className="flex items-center gap-1.5 mt-2 pt-2 border-t border-white/20">
          <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-xs font-bold">
            {routineData.headOfDepartment.name.split(' ').slice(-1)[0][0]}
          </div>
          <div>
            <p className="text-xs font-semibold">{routineData.headOfDepartment.name}</p>
            <p className="text-[10px] text-white/70">{routineData.headOfDepartment.designation}</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="rounded-2xl p-4 shadow-sm flex gap-3" style={{ background: 'var(--surface)' }}>
        <FilterSelect
          value={filterDay}
          onChange={d => setFilterDay(d)}
          placeholder="All Days"
          options={days.map(d => ({ value: d, label: DAY_FULL[d] ?? d }))}
        />
        <FilterSelect
          value={filterBatch}
          onChange={setFilterBatch}
          placeholder="All Batches"
          options={batches.map(b => ({ value: b, label: `${b} Batch` }))}
        />
      </div>

      {/* Special blocks */}
      {routineData.specialBlocks.map(b => {
        if (filterDay && b.day !== filterDay) return null;
        return (
          <div
            key={b.label}
            className="rounded-xl px-4 py-3 flex items-center gap-3"
            style={{ background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.2)' }}
          >
            <Info size={14} style={{ color: '#3B82F6' }} />
            <div>
              <span className="text-xs font-bold" style={{ color: '#3B82F6' }}>{DAY_FULL[b.day] ?? b.day}</span>
              <span className="text-xs ml-2" style={{ color: 'var(--muted)' }}>{b.label} — Slot {b.slots.join(', ')} — {b.appliesTo}</span>
            </div>
          </div>
        );
      })}

      {/* Day accordions */}
      {activeDays.map(day => {
        const daySessions = filteredSessions.filter(s => s.day === day);
        if (daySessions.length === 0 && !filterDay) return null;
        const groups = groupSessions(daySessions);
        const isOpen = openDays.has(day);

        return (
          <div key={day} className="rounded-2xl overflow-hidden shadow-sm" style={{ background: 'var(--surface)' }}>
            {/* Day header */}
            <button
              onClick={() => toggleDay(day)}
              className="w-full flex items-center justify-between px-4 py-3.5"
              style={{ borderBottom: isOpen ? '1px solid var(--border)' : 'none' }}
            >
              <div className="flex items-center gap-2.5">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold text-white"
                  style={{ background: 'linear-gradient(135deg,#15B97B,#23C3B6)' }}
                >
                  {day}
                </div>
                <div className="text-left">
                  <p className="font-semibold text-sm" style={{ color: 'var(--text)', fontFamily: 'var(--font-poppins)' }}>
                    {DAY_FULL[day] ?? day}
                  </p>
                  <p className="text-xs" style={{ color: 'var(--muted)' }}>
                    {daySessions.length} session{daySessions.length !== 1 ? 's' : ''}
                  </p>
                </div>
              </div>
              {isOpen ? <ChevronUp size={16} style={{ color: 'var(--muted)' }} /> : <ChevronDown size={16} style={{ color: 'var(--muted)' }} />}
            </button>

            {isOpen && (
              <div className="p-3 flex flex-col gap-3">
                {groups.length === 0 ? (
                  <p className="text-xs text-center py-4" style={{ color: 'var(--muted)' }}>No sessions</p>
                ) : (
                  groups.map(({ key, sessions: gs }) => (
                    <BatchSection key={`${key.batch}-${key.semester}-${key.section}`} groupKey={key} sessions={gs} />
                  ))
                )}
              </div>
            )}
          </div>
        );
      })}

      {/* Teacher legend */}
      <div className="rounded-2xl p-4 shadow-sm" style={{ background: 'var(--surface)' }}>
        <button
          className="w-full flex items-center justify-between text-sm font-semibold"
          style={{ color: 'var(--text)', fontFamily: 'var(--font-poppins)' }}
          onClick={() => setShowLegend(p => !p)}
        >
          Teacher Legend
          {showLegend ? <ChevronUp size={14} style={{ color: 'var(--muted)' }} /> : <ChevronDown size={14} style={{ color: 'var(--muted)' }} />}
        </button>
        {showLegend && (
          <div className="mt-3 grid grid-cols-1 gap-1">
            {Object.entries(teachers).map(([initials, name]) => (
              <div key={initials} className="flex items-center gap-2 text-xs">
                <span
                  className="w-10 text-center font-bold px-1 py-0.5 rounded text-white flex-shrink-0"
                  style={{ background: 'linear-gradient(135deg,#15B97B,#23C3B6)', fontSize: '10px' }}
                >
                  {initials}
                </span>
                <span style={{ color: 'var(--muted)' }}>{name}</span>
              </div>
            ))}
            {routineData.unmappedInitials.length > 0 && (
              <p className="text-xs mt-2" style={{ color: 'var(--muted)' }}>
                <span className="font-semibold">Unmapped:</span> {routineData.unmappedInitials.join(', ')} (names not in source legend)
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function BatchSection({ groupKey, sessions }: { groupKey: GroupKey; sessions: RoutineSession[] }) {
  return (
    <div className="rounded-xl overflow-hidden" style={{ border: '1px solid var(--border)' }}>
      {/* batch header */}
      <div
        className="flex items-center gap-2 px-3 py-2"
        style={{ background: 'var(--bg)' }}
      >
        <span
          className="text-[10px] font-bold px-2 py-0.5 rounded-full text-white"
          style={{ background: 'linear-gradient(135deg,#3B82F6,#22D3EE)' }}
        >
          {groupKey.batch} Batch
        </span>
        <span className="text-xs font-medium" style={{ color: 'var(--text)' }}>
          {groupKey.semester} Semester
        </span>
        {groupKey.section && (
          <span className="text-xs" style={{ color: 'var(--muted)' }}>• {groupKey.section}</span>
        )}
      </div>

      {/* scrollable slot table */}
      <div className="overflow-x-auto">
        <table className="w-full text-xs" style={{ minWidth: '480px' }}>
          <thead>
            <tr style={{ background: 'var(--bg)' }}>
              {timeSlots.map(ts => (
                <th
                  key={ts.id}
                  className="px-2 py-2 text-center font-semibold whitespace-nowrap"
                  style={{ color: 'var(--muted)', borderBottom: '1px solid var(--border)', borderLeft: '1px solid var(--border)' }}
                >
                  {ts.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              {renderSlotCells(sessions)}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

function renderSlotCells(sessions: RoutineSession[]) {
  const cells: React.ReactNode[] = [];
  const renderedSlots = new Set<number>();

  for (const ts of timeSlots) {
    if (renderedSlots.has(ts.id)) continue;
    const session = sessions.find(s => s.slots.includes(ts.id));
    if (session) {
      const colSpan = session.slots.length;
      session.slots.forEach(id => renderedSlots.add(id));
      cells.push(
        <td
          key={ts.id}
          colSpan={colSpan}
          className="px-2 py-2 text-center align-top"
          style={{ borderLeft: '1px solid var(--border)', borderTop: '1px solid var(--border)' }}
        >
          <p className="font-bold" style={{ color: 'var(--text)' }}>{session.course}</p>
          <p style={{ color: 'var(--muted)' }}>{resolveTeacher(session.teacher)}</p>
          <p className="font-medium" style={{ color: '#16C47F' }}>R-{session.room}</p>
        </td>
      );
    } else {
      renderedSlots.add(ts.id);
      cells.push(
        <td
          key={ts.id}
          className="px-2 py-3 text-center"
          style={{ borderLeft: '1px solid var(--border)', borderTop: '1px solid var(--border)', color: 'var(--muted)' }}
        >
          —
        </td>
      );
    }
  }
  return cells;
}

function FilterSelect({
  value,
  onChange,
  placeholder,
  options,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  options: { value: string; label: string }[];
}) {
  return (
    <select
      value={value}
      onChange={e => onChange(e.target.value)}
      className="flex-1 rounded-xl px-3 py-2.5 text-xs border outline-none appearance-none cursor-pointer"
      style={{
        background: 'var(--bg)',
        color: value ? 'var(--text)' : 'var(--muted)',
        borderColor: 'var(--border)',
      }}
    >
      <option value="">{placeholder}</option>
      {options.map(o => (
        <option key={o.value} value={o.value}>{o.label}</option>
      ))}
    </select>
  );
}

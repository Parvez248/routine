'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, BookOpen, AlertTriangle, CheckCircle, XCircle, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useClasses } from '@/context/ClassesContext';
import { useToast } from '@/context/ToastContext';
import { availableRooms, hasTeacherConflict } from '@/lib/availability';
import { TIME_SLOTS } from '@/lib/time';
import { COURSE_CATALOG, ROOMS, PROGRAMS, SEMESTERS, DAYS_OF_WEEK } from '@/data/seed';
import routineData from '@/data/routine-data.json';
import type { ClassType, Course } from '@/lib/types';

const ROUTINE_SESSIONS = routineData.sessions as { day: string; batch: string; semester: string; section: string | null; slots: number[]; course: string; teacher: string; room: string }[];

export default function AddClassPage() {
  const { classes, addClass } = useClasses();
  const { showToast } = useToast();
  const router = useRouter();

  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [courseCode, setCourseCode] = useState('');
  const [courseName, setCourseName] = useState('');
  const [classType, setClassType] = useState<ClassType>('Theory');
  const [day, setDay] = useState('');
  const [timeSlotId, setTimeSlotId] = useState<number | ''>('');
  const [room, setRoom] = useState('');
  const [program, setProgram] = useState('BSc');
  const [semester, setSemester] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const selectedSlot = timeSlotId !== '' ? TIME_SLOTS.find(s => s.id === timeSlotId) : null;

  const roomStatus = day && selectedSlot
    ? availableRooms(day, [timeSlotId as number], classes, ROUTINE_SESSIONS, ROOMS.map(r => r.id))
    : null;

  const handleCourseSelect = (code: string) => {
    const c = COURSE_CATALOG.find(x => x.code === code);
    if (c) {
      setSelectedCourse(c);
      setCourseCode(c.code);
      setCourseName(c.name);
      setClassType(c.type);
    } else {
      setSelectedCourse(null);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!courseCode.trim() || !day || !room) {
      showToast('Please fill in all required fields.', 'error');
      return;
    }
    if (!timeSlotId) {
      showToast('Please select a time slot.', 'error');
      return;
    }
    if (!semester) {
      showToast('Please select a semester.', 'error');
      return;
    }

    const busy = roomStatus?.find(r => r.room === room)?.busy;
    if (busy) {
      showToast('That room is busy at the selected time.', 'error');
      return;
    }

    const conflict = hasTeacherConflict(day, timeSlotId as number, classes);
    if (conflict) {
      showToast('You already have a class at that time!', 'error');
      return;
    }

    const slot = TIME_SLOTS.find(s => s.id === timeSlotId);
    setSubmitting(true);

    addClass({
      courseCode: courseCode.trim(),
      courseName: courseName.trim(),
      type: classType,
      day,
      timeSlotId: timeSlotId as number,
      startTime: slot ? formatTime(slot.start) : '',
      endTime: slot ? formatTime(slot.end) : '',
      room,
      program,
      semester,
      sectionLabel: `${semesterOrdinal(semester)} Sem (${program.toUpperCase()})`,
    });

    showToast('Class added successfully!');
    router.push('/');
  };

  return (
    <div className="flex flex-col gap-5">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-1">
          <Link
            href="/"
            className="w-8 h-8 rounded-xl flex items-center justify-center transition-colors"
            style={{ background: 'var(--surface)', color: 'var(--muted)' }}
            aria-label="Back"
          >
            <ArrowLeft size={16} />
          </Link>
          <div className="flex items-center gap-2">
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center text-white"
              style={{ background: 'linear-gradient(135deg,#10B981,#14B8A6)' }}
            >
              <Plus size={16} />
            </div>
            <h1
              className="text-lg font-bold"
              style={{ fontFamily: 'var(--font-poppins)', color: 'var(--text)' }}
            >
              Add New Class
            </h1>
          </div>
        </div>
        <p className="text-xs ml-11" style={{ color: 'var(--muted)' }}>
          Select a course and check room availability before adding.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {/* Select Course */}
        <FormCard>
          <Label>Select Course *</Label>
          <select
            value={selectedCourse?.code ?? ''}
            onChange={e => handleCourseSelect(e.target.value)}
            className="form-select"
            style={selectStyle}
          >
            <option value="">— Select a course —</option>
            {COURSE_CATALOG.map(c => (
              <option key={c.code} value={c.code}>{c.code} — {c.name}</option>
            ))}
          </select>
        </FormCard>

        {/* Course Code & Type */}
        <FormCard>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label>Course Code</Label>
              <Input
                value={courseCode}
                onChange={setCourseCode}
                placeholder="e.g. ICE1211"
              />
            </div>
            <div>
              <Label>Class Type</Label>
              <select
                value={classType}
                onChange={e => setClassType(e.target.value as ClassType)}
                style={selectStyle}
              >
                <option value="Theory">Theory</option>
                <option value="Lab">Lab</option>
              </select>
            </div>
          </div>
        </FormCard>

        {/* Course Name */}
        <FormCard>
          <Label>Course Name</Label>
          <Input
            value={courseName}
            onChange={setCourseName}
            placeholder="e.g. Digital Signal Processing"
          />
        </FormCard>

        {/* Day & Time Slot */}
        <FormCard>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label>Day *</Label>
              <select
                value={day}
                onChange={e => { setDay(e.target.value); setRoom(''); }}
                style={selectStyle}
              >
                <option value="">— Select day —</option>
                {DAYS_OF_WEEK.map(d => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>
            <div>
              <Label>Time Slot</Label>
              <select
                value={timeSlotId}
                onChange={e => { setTimeSlotId(e.target.value ? Number(e.target.value) : ''); setRoom(''); }}
                style={selectStyle}
              >
                <option value="">— Select slot —</option>
                {TIME_SLOTS.map(s => (
                  <option key={s.id} value={s.id}>{s.label}</option>
                ))}
              </select>
            </div>
          </div>
          {selectedSlot && (
            <p className="text-xs mt-2" style={{ color: '#16C47F' }}>
              {formatTime(selectedSlot.start)} – {formatTime(selectedSlot.end)}
            </p>
          )}
        </FormCard>

        {/* Room Availability */}
        <FormCard>
          <Label>Select Room *</Label>
          {!day || !selectedSlot ? (
            <div
              className="flex items-start gap-3 rounded-xl p-3 mt-2"
              style={{ background: 'rgba(245,158,11,0.1)' }}
            >
              <AlertTriangle size={16} className="mt-0.5 flex-shrink-0" style={{ color: '#F59E0B' }} />
              <div>
                <p className="text-xs font-semibold" style={{ color: '#F59E0B' }}>
                  Select Day &amp; Time First
                </p>
                <p className="text-xs mt-0.5" style={{ color: 'var(--muted)' }}>
                  Room availability will be shown based on your selected time slot.
                </p>
              </div>
            </div>
          ) : (
            <div className="mt-2 flex flex-col gap-1.5 max-h-52 overflow-y-auto pr-1">
              {roomStatus!.map(({ room: r, busy }) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => !busy && setRoom(r)}
                  disabled={busy}
                  className="flex items-center justify-between px-3 py-2.5 rounded-xl text-sm border transition-all"
                  style={{
                    background: room === r ? 'rgba(22,196,127,0.1)' : 'var(--bg)',
                    borderColor: room === r ? '#16C47F' : busy ? 'var(--border)' : 'var(--border)',
                    color: busy ? 'var(--muted)' : 'var(--text)',
                    opacity: busy ? 0.6 : 1,
                    cursor: busy ? 'not-allowed' : 'pointer',
                  }}
                >
                  <span className="font-medium">Room {r}</span>
                  <span
                    className="flex items-center gap-1 text-xs font-semibold"
                    style={{ color: busy ? '#EF4444' : '#16C47F' }}
                  >
                    {busy ? <XCircle size={13} /> : <CheckCircle size={13} />}
                    {busy ? 'Busy' : 'Available'}
                  </span>
                </button>
              ))}
            </div>
          )}
          {room && (
            <p className="text-xs mt-2 font-medium" style={{ color: '#16C47F' }}>
              Selected: Room {room}
            </p>
          )}
        </FormCard>

        {/* Program & Semester */}
        <FormCard>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label>Program</Label>
              <select
                value={program}
                onChange={e => setProgram(e.target.value)}
                style={selectStyle}
              >
                {PROGRAMS.map(p => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>
            <div>
              <Label>Semester</Label>
              <select
                value={semester}
                onChange={e => setSemester(e.target.value)}
                style={selectStyle}
              >
                <option value="">— Select —</option>
                {SEMESTERS.map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>
        </FormCard>

        <button
          type="submit"
          disabled={submitting}
          className="w-full py-4 rounded-xl text-white font-bold text-sm flex items-center justify-center gap-2 transition-opacity disabled:opacity-70"
          style={{ background: 'linear-gradient(100deg,#15B97B,#23C3B6,#36B4E6)' }}
        >
          <BookOpen size={16} />
          {submitting ? 'Adding…' : 'Add Class'}
        </button>
      </form>
    </div>
  );
}

function FormCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-2xl p-4 shadow-sm" style={{ background: 'var(--surface)' }}>
      {children}
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <label className="block text-xs font-semibold mb-1.5" style={{ color: 'var(--text)' }}>
      {children}
    </label>
  );
}

function Input({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <input
      type="text"
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full rounded-xl px-3 py-2.5 text-sm border outline-none"
      style={{
        background: 'var(--bg)',
        color: 'var(--text)',
        borderColor: 'var(--border)',
      }}
    />
  );
}

const selectStyle: React.CSSProperties = {
  width: '100%',
  borderRadius: '0.75rem',
  padding: '0.625rem 0.75rem',
  fontSize: '0.875rem',
  border: '1px solid var(--border)',
  background: 'var(--bg)',
  color: 'var(--text)',
  outline: 'none',
  appearance: 'none',
  cursor: 'pointer',
};

function formatTime(t: string): string {
  const [h, m] = t.split(':').map(Number);
  const period = h >= 12 ? 'PM' : 'AM';
  const hour = h % 12 || 12;
  return `${hour}:${String(m).padStart(2, '0')} ${period}`;
}

function semesterOrdinal(s: string): string {
  return s.replace(' Semester', '').replace('st', 'st').replace('nd', 'nd');
}

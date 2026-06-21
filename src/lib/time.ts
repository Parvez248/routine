import type { TimeSlot } from './types';
import routineData from '@/data/routine-data.json';

export const TIME_SLOTS: TimeSlot[] = routineData.timeSlots as TimeSlot[];

export function getSlotById(id: number): TimeSlot | undefined {
  return TIME_SLOTS.find(s => s.id === id);
}

export function formatTime(t: string): string {
  const [h, m] = t.split(':').map(Number);
  const period = h >= 12 ? 'PM' : 'AM';
  const hour = h % 12 || 12;
  return `${hour}:${String(m).padStart(2, '0')} ${period}`;
}

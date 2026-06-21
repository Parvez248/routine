import type { MyClass, RoutineSession } from './types';

export interface SessionLike {
  room: string;
  day: string;
  slots: number[];
}

function toSessionLike(c: MyClass): SessionLike | null {
  if (!c.timeSlotId) return null;
  return { room: c.room, day: c.day, slots: [c.timeSlotId] };
}

function routineSessionDay(s: RoutineSession): string {
  const map: Record<string, string> = {
    Sat: 'Saturday', Sun: 'Sunday', Mon: 'Monday',
    Tues: 'Tuesday', Wed: 'Wednesday',
  };
  return map[s.day] ?? s.day;
}

function slotsIntersect(a: number[], b: number[]) {
  return a.some(x => b.includes(x));
}

export function isRoomBusy(
  room: string,
  day: string,
  slotIds: number[],
  myClasses: MyClass[],
  routineSessions: RoutineSession[],
  includeRoutine = true,
): boolean {
  const myBusy = myClasses.some(c => {
    const s = toSessionLike(c);
    return s && s.room === room && s.day === day && slotsIntersect(s.slots, slotIds);
  });
  if (myBusy) return true;
  if (!includeRoutine) return false;
  return routineSessions.some(
    s => s.room === room && routineSessionDay(s) === day && slotsIntersect(s.slots, slotIds),
  );
}

export function availableRooms(
  day: string,
  slotIds: number[],
  myClasses: MyClass[],
  routineSessions: RoutineSession[],
  roomList: string[],
  includeRoutine = true,
): { room: string; busy: boolean }[] {
  return roomList.map(room => ({
    room,
    busy: isRoomBusy(room, day, slotIds, myClasses, routineSessions, includeRoutine),
  }));
}

export function hasTeacherConflict(
  day: string,
  slotId: number,
  myClasses: MyClass[],
  excludeId?: string,
): boolean {
  return myClasses.some(
    c => c.id !== excludeId && c.day === day && c.timeSlotId === slotId,
  );
}

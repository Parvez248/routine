import type { MyClass } from './types';

const JS_DAY_TO_NAME: Record<number, string> = {
  0: 'Sunday',
  1: 'Monday',
  2: 'Tuesday',
  3: 'Wednesday',
  4: 'Thursday',
  5: 'Friday',
  6: 'Saturday',
};

export function getTodayName(): string {
  return JS_DAY_TO_NAME[new Date().getDay()] ?? '';
}

export function computeStats(classes: MyClass[]) {
  const today = getTodayName();
  const todayCount = classes.filter(c => c.day === today).length;
  const weekCount = classes.length;
  const courseCount = new Set(classes.map(c => c.courseCode)).size;
  return { todayCount, weekCount, courseCount };
}

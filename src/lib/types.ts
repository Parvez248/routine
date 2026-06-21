export type ClassType = 'Theory' | 'Lab';

export interface Teacher {
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
  initials?: string;
}

export interface Course {
  code: string;
  name: string;
  type: ClassType;
}

export interface MyClass {
  id: string;
  courseCode: string;
  courseName: string;
  type: ClassType;
  day: string;
  timeSlotId?: number;
  startTime: string;
  endTime: string;
  room: string;
  program: string;
  semester: string;
  sectionLabel?: string;
}

export interface Room {
  id: string;
  name: string;
}

export interface TimeSlot {
  id: number;
  label: string;
  start: string;
  end: string;
}

export interface RoutineSession {
  day: string;
  batch: string;
  semester: string;
  section: string | null;
  slots: number[];
  course: string;
  teacher: string;
  room: string;
}

export interface SpecialBlock {
  day: string;
  label: string;
  slots: number[];
  appliesTo: string;
}

export interface RoutineData {
  university: string;
  department: string;
  title: string;
  effectiveDate: string;
  headOfDepartment: { name: string; designation: string };
  days: string[];
  timeSlots: TimeSlot[];
  teachers: Record<string, string>;
  unmappedInitials: string[];
  specialBlocks: SpecialBlock[];
  sessions: RoutineSession[];
}

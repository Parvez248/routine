'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { DEMO_CLASSES } from '@/data/seed';
import type { MyClass } from '@/lib/types';

interface ClassesContextValue {
  classes: MyClass[];
  addClass: (c: Omit<MyClass, 'id'>) => void;
  updateClass: (c: MyClass) => void;
  deleteClass: (id: string) => void;
  hydrated: boolean;
}

const ClassesContext = createContext<ClassesContextValue>({
  classes: [],
  addClass: () => {},
  updateClass: () => {},
  deleteClass: () => {},
  hydrated: false,
});

export function ClassesProvider({ children }: { children: React.ReactNode }) {
  const [classes, setClasses] = useState<MyClass[]>(DEMO_CLASSES);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('my-classes');
      if (stored) setClasses(JSON.parse(stored) as MyClass[]);
    } catch {
      // ignore
    }
    setHydrated(true);
  }, []);

  const persist = (next: MyClass[]) => {
    setClasses(next);
    localStorage.setItem('my-classes', JSON.stringify(next));
  };

  const addClass = (c: Omit<MyClass, 'id'>) => {
    const next = [...classes, { ...c, id: `c${Date.now()}` }];
    persist(next);
  };

  const updateClass = (c: MyClass) => {
    persist(classes.map(x => (x.id === c.id ? c : x)));
  };

  const deleteClass = (id: string) => {
    persist(classes.filter(x => x.id !== id));
  };

  return (
    <ClassesContext.Provider value={{ classes, addClass, updateClass, deleteClass, hydrated }}>
      {children}
    </ClassesContext.Provider>
  );
}

export function useClasses() {
  return useContext(ClassesContext);
}

'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { DEMO_TEACHER } from '@/data/seed';
import type { Teacher } from '@/lib/types';

interface AuthContextValue {
  teacher: Teacher | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextValue>({
  teacher: null,
  login: async () => {},
  logout: () => {},
  loading: true,
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [teacher, setTeacher] = useState<Teacher | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('teacher');
      if (stored) setTeacher(JSON.parse(stored) as Teacher);
    } catch {
      // ignore
    }
    setLoading(false);
  }, []);

  const login = async (email: string, _password: string) => {
    // Phase 1: accept any non-empty credentials
    const t: Teacher = { ...DEMO_TEACHER, email };
    setTeacher(t);
    localStorage.setItem('teacher', JSON.stringify(t));
  };

  const logout = () => {
    setTeacher(null);
    localStorage.removeItem('teacher');
  };

  return (
    <AuthContext.Provider value={{ teacher, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

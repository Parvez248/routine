import type { Metadata } from 'next';
import { Poppins, Inter } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/context/ThemeContext';
import { AuthProvider } from '@/context/AuthContext';
import { ClassesProvider } from '@/context/ClassesContext';
import { ToastProvider } from '@/context/ToastContext';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Smart Routine Hub',
  description: 'Class routine management for university teachers',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${poppins.variable} ${inter.variable}`}>
        <ThemeProvider>
          <AuthProvider>
            <ClassesProvider>
              <ToastProvider>
                {children}
              </ToastProvider>
            </ClassesProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

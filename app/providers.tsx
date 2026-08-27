'use client';

import { ThemeProvider } from '@/lib/contexts/ThemeContext';
import { AuthProvider } from '@/lib/contexts/AuthContext';
import { SearchProvider } from '@/lib/contexts/SearchContext';
import type { ReactNode } from 'react';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <AuthProvider>
        <SearchProvider>
          {children}
        </SearchProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

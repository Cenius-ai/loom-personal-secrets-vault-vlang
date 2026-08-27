'use client';

import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from 'react';

interface AuthContextValue {
  token: string | null;
  isLocked: boolean;
  masterPasswordSet: boolean | null; // null = loading
  isLoading: boolean;
  login: (password: string) => Promise<{ success: boolean; error?: string }>;
  setupPassword: (password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue>({
  token: null,
  isLocked: true,
  masterPasswordSet: null,
  isLoading: true,
  login: async () => ({ success: false }),
  setupPassword: async () => ({ success: false }),
  logout: () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [masterPasswordSet, setMasterPasswordSet] = useState<boolean | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check status on mount
  useEffect(() => {
    (async () => {
      try {
        const res = await fetch('/api/auth/status');
        const data = await res.json();
        setMasterPasswordSet(data.set);

        if (data.set) {
          const stored = localStorage.getItem('loom-token');
          if (stored) {
            // Validate the stored token by making an authenticated request
            const testRes = await fetch('/api/folders', {
              headers: { Authorization: `Bearer ${stored}` },
            });
            if (testRes.ok) {
              setToken(stored);
            } else {
              localStorage.removeItem('loom-token');
            }
          }
        }
      } catch {
        // Offline / error — assume not set
        setMasterPasswordSet(false);
      } finally {
        setIsLoading(false);
      }
    })();
  }, []);

  const login = useCallback(async (password: string) => {
    try {
      const res = await fetch('/api/auth/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) {
        return { success: false, error: data.error ?? 'Incorrect password' };
      }
      localStorage.setItem('loom-token', data.token);
      setToken(data.token);
      return { success: true };
    } catch {
      return { success: false, error: 'Network error — try again' };
    }
  }, []);

  const setupPassword = useCallback(async (password: string) => {
    try {
      const res = await fetch('/api/auth/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) {
        return { success: false, error: data.error ?? 'Setup failed' };
      }
      localStorage.setItem('loom-token', data.token);
      setToken(data.token);
      setMasterPasswordSet(true);
      return { success: true };
    } catch {
      return { success: false, error: 'Network error — try again' };
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('loom-token');
    setToken(null);
  }, []);

  const isLocked = masterPasswordSet === true && !token;

  return (
    <AuthContext.Provider value={{ token, isLocked, masterPasswordSet, isLoading, login, setupPassword, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

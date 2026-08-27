'use client';

import { useTheme } from '@/lib/contexts/ThemeContext';
import { Sun, Moon, Monitor } from 'lucide-react';

export function ThemeSelector() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="flex flex-col gap-3">
      <p className="text-sm font-medium text-fg-muted">Theme</p>
      <div className="flex gap-2">
        <button
          onClick={() => setTheme('dark')}
          className={`flex items-center gap-2 rounded-btn border px-4 py-2.5 text-sm font-medium transition-colors ${
            theme === 'dark'
              ? 'border-accent bg-accent-muted text-accent'
              : 'border-border text-fg-muted hover:text-fg hover:bg-surface-hover'
          }`}
        >
          <Moon size={15} strokeWidth={1.5} />
          Dark
        </button>
        <button
          onClick={() => setTheme('light')}
          className={`flex items-center gap-2 rounded-btn border px-4 py-2.5 text-sm font-medium transition-colors ${
            theme === 'light'
              ? 'border-accent bg-accent-muted text-accent'
              : 'border-border text-fg-muted hover:text-fg hover:bg-surface-hover'
          }`}
        >
          <Sun size={15} strokeWidth={1.5} />
          Light
        </button>
      </div>
    </div>
  );
}

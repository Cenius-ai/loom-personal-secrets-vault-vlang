'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/contexts/AuthContext';
import { Navbar } from '@/components/Navbar';
import { ThemeSelector } from '@/components/ThemeSelector';
import { Settings, RefreshCw } from 'lucide-react';

export default function SettingsPage() {
  const router = useRouter();
  const { token, isLocked, isLoading, masterPasswordSet } = useAuth();

  useEffect(() => {
    if (!isLoading) {
      if (masterPasswordSet === false || isLocked) {
        router.replace('/lock');
      }
    }
  }, [isLoading, isLocked, masterPasswordSet, router]);

  const handleResetDemo = async () => {
    if (!confirm('Reset all data to the demo defaults? This will delete any secrets you have added.')) return;
    if (!token) return;
    try {
      await fetch('/api/folders', {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
    } catch {
      // If the first folder delete fails, try direct approach
    }
    // Reload to trigger re-seed
    window.location.reload();
  };

  return (
    <>
      <Navbar />
      <main className="container-page py-8">
        <div className="mb-8 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-muted text-accent">
            <Settings size={20} strokeWidth={1.5} />
          </div>
          <h1 className="font-display text-2xl font-semibold text-fg">Settings</h1>
        </div>

        <div className="flex flex-col gap-8">
          {/* Theme */}
          <div className="rounded-card border border-border-hairline bg-surface-raised p-5">
            <ThemeSelector />
          </div>

          {/* About data */}
          <div className="rounded-card border border-border-hairline bg-surface-raised p-5">
            <h3 className="mb-3 text-sm font-semibold text-fg">Demo Data</h3>
            <p className="mb-4 text-sm text-fg-muted">
              Loom ships with sample folders and secrets so you can explore the interface.
              You can restore them at any time — this will replace all current data.
            </p>
            <button
              onClick={handleResetDemo}
              className="inline-flex items-center gap-2 rounded-btn border border-border px-4 py-2 text-sm font-medium text-fg-muted hover:text-fg hover:bg-surface-hover transition-colors"
            >
              <RefreshCw size={14} strokeWidth={1.5} />
              Reset to Demo Data
            </button>
          </div>

          {/* Info */}
          <div className="rounded-card border border-border-hairline bg-surface-raised p-5">
            <h3 className="mb-3 text-sm font-semibold text-fg">About Loom</h3>
            <p className="text-sm text-fg-muted">
              Loom is a personal secrets vault — a local password manager designed for
              demonstration and personal use. All data is stored in a JSON file on your
              machine. The master password lock provides a basic gate; this is not a
              substitute for a cryptographically secure password manager.
            </p>
          </div>
        </div>
      </main>
    </>
  );
}

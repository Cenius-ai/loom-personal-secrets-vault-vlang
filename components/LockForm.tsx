'use client';

import { useState, type FormEvent } from 'react';
import { Lock, KeyRound, AlertCircle } from 'lucide-react';

interface LockFormProps {
  mode: 'setup' | 'verify';
  onSubmit: (password: string) => Promise<{ success: boolean; error?: string }>;
}

export function LockForm({ mode, onSubmit }: LockFormProps) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (password.length < 3) {
      setError('Password must be at least 3 characters');
      return;
    }

    setSubmitting(true);
    try {
      const result = await onSubmit(password);
      if (!result.success) {
        setError(result.error ?? 'Authentication failed');
      }
    } catch {
      setError('Something went wrong — try again');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto flex min-h-[80vh] max-w-md flex-col items-center justify-center px-4">
      {/* Icon */}
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent-muted text-accent">
        {mode === 'setup' ? (
          <KeyRound size={28} strokeWidth={1.5} />
        ) : (
          <Lock size={28} strokeWidth={1.5} />
        )}
      </div>

      <h1 className="mb-2 font-display text-2xl font-semibold text-fg">
        {mode === 'setup' ? 'Create Master Password' : 'Unlock Vault'}
      </h1>
      <p className="mb-8 text-center text-sm text-fg-muted max-w-xs">
        {mode === 'setup'
          ? 'Set a master password to protect your secrets. You will need it each time you open Loom.'
          : 'Enter your master password to access your vault.'}
      </p>

      {/* Demo hint */}
      <div className="mb-6 w-full rounded-card border border-accent/25 bg-accent-muted px-4 py-3 text-center">
        <p className="text-sm text-fg-muted">
          <span className="font-semibold text-accent">Demo:</span>{' '}
          <span className="text-fg">master password is</span>{' '}
          <code className="rounded-sm bg-surface px-1.5 py-0.5 text-xs font-mono text-accent">cenius</code>
        </p>
      </div>

      <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4">
        {error && (
          <div className="flex items-center gap-2 rounded-card border border-danger/30 bg-danger-muted px-4 py-2.5 text-sm text-danger">
            <AlertCircle size={15} strokeWidth={1.5} className="shrink-0" />
            {error}
          </div>
        )}

        <div className="flex flex-col gap-1.5">
          <label htmlFor="master-password" className="text-sm font-medium text-fg-muted">
            Master Password
          </label>
          <input
            id="master-password"
            name="masterPassword"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter master password"
            autoFocus
            className="w-full rounded-input border border-border bg-surface-raised py-2.5 px-3.5 text-fg placeholder:text-fg-subtle focus:border-accent focus:outline-none transition-colors"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-btn bg-accent py-2.5 text-sm font-semibold text-accent-fg hover:brightness-105 disabled:opacity-50 transition-all"
        >
          {submitting
            ? 'Please wait…'
            : mode === 'setup'
              ? 'Set Master Password'
              : 'Unlock'}
        </button>
      </form>
    </div>
  );
}

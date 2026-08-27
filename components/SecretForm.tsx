'use client';

import { useState, type FormEvent } from 'react';
import { X } from 'lucide-react';
import { PasswordField } from './PasswordField';
import type { Folder, Secret } from '@/lib/types';

interface SecretFormProps {
  folders: Folder[];
  initial?: Partial<Secret> & { folderId?: string };
  onSubmit: (data: {
    folderId: string;
    name: string;
    username: string;
    password: string;
    url: string;
    notes: string;
  }) => Promise<void>;
  onCancel: () => void;
  submitLabel?: string;
}

export function SecretForm({
  folders,
  initial,
  onSubmit,
  onCancel,
  submitLabel = 'Save Secret',
}: SecretFormProps) {
  const [folderId, setFolderId] = useState(initial?.folderId ?? folders[0]?.id ?? '');
  const [name, setName] = useState(initial?.name ?? '');
  const [username, setUsername] = useState(initial?.username ?? '');
  const [password, setPassword] = useState(initial?.password ?? '');
  const [url, setUrl] = useState(initial?.url ?? '');
  const [notes, setNotes] = useState(initial?.notes ?? '');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!folderId) { setError('Select a folder'); return; }
    if (!name.trim()) { setError('Name is required'); return; }
    if (!username.trim()) { setError('Username is required'); return; }
    if (!password) { setError('Password is required'); return; }

    setSubmitting(true);
    try {
      await onSubmit({
        folderId,
        name: name.trim(),
        username: username.trim(),
        password,
        url: url.trim(),
        notes: notes.trim(),
      });
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to save secret');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="font-display text-lg font-semibold text-fg">
          {initial?.id ? 'Edit Secret' : 'New Secret'}
        </h3>
        <button
          type="button"
          onClick={onCancel}
          className="inline-flex h-8 w-8 items-center justify-center rounded-btn text-fg-muted hover:text-fg hover:bg-surface-hover transition-colors"
          aria-label="Cancel"
        >
          <X size={17} strokeWidth={1.5} />
        </button>
      </div>

      {error && (
        <div className="rounded-card border border-danger/30 bg-danger-muted px-4 py-2.5 text-sm text-danger">
          {error}
        </div>
      )}

      {/* Folder select */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="form-folder" className="text-sm font-medium text-fg-muted">Folder</label>
        <select
          id="form-folder"
          value={folderId}
          onChange={(e) => setFolderId(e.target.value)}
          className="w-full rounded-input border border-border bg-surface-raised py-2 px-3 text-sm text-fg focus:border-accent focus:outline-none transition-colors"
        >
          {folders.map((f) => (
            <option key={f.id} value={f.id}>{f.name}</option>
          ))}
        </select>
      </div>

      {/* Name */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="form-name" className="text-sm font-medium text-fg-muted">Name</label>
        <input
          id="form-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Company Email"
          maxLength={200}
          className="w-full rounded-input border border-border bg-surface-raised py-2 px-3 text-sm text-fg placeholder:text-fg-subtle focus:border-accent focus:outline-none transition-colors"
        />
      </div>

      {/* Username */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="form-username" className="text-sm font-medium text-fg-muted">Username</label>
        <input
          id="form-username"
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="e.g. alex@company.com"
          maxLength={200}
          className="w-full rounded-input border border-border bg-surface-raised py-2 px-3 text-sm text-fg placeholder:text-fg-subtle focus:border-accent focus:outline-none transition-colors"
        />
      </div>

      {/* Password */}
      <PasswordField
        value={password}
        onChange={setPassword}
        label="Password"
        placeholder="Enter a strong password"
        required
      />

      {/* URL */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="form-url" className="text-sm font-medium text-fg-muted">
          URL <span className="text-fg-subtle">(optional)</span>
        </label>
        <input
          id="form-url"
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://example.com"
          className="w-full rounded-input border border-border bg-surface-raised py-2 px-3 text-sm text-fg placeholder:text-fg-subtle focus:border-accent focus:outline-none transition-colors"
        />
      </div>

      {/* Notes */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="form-notes" className="text-sm font-medium text-fg-muted">
          Notes <span className="text-fg-subtle">(optional)</span>
        </label>
        <textarea
          id="form-notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={3}
          placeholder="Any extra details…"
          className="w-full rounded-input border border-border bg-surface-raised py-2 px-3 text-sm text-fg placeholder:text-fg-subtle focus:border-accent focus:outline-none transition-colors resize-y"
        />
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3 pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 rounded-btn bg-accent px-5 py-2.5 text-sm font-semibold text-accent-fg hover:brightness-105 disabled:opacity-50 transition-all"
        >
          {submitting ? 'Saving…' : submitLabel}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="inline-flex items-center gap-2 rounded-btn px-4 py-2.5 text-sm font-medium text-fg-muted hover:text-fg hover:bg-surface-hover transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

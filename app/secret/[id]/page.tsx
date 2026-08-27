'use client';

import { useEffect, useState, useCallback } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/lib/contexts/AuthContext';
import { Navbar } from '@/components/Navbar';
import { SecretForm } from '@/components/SecretForm';
import { PasswordField } from '@/components/PasswordField';
import { ArrowLeft, Globe, Folder, Pencil, Trash2, Clock, Copy, Check } from 'lucide-react';
import type { Secret, Folder as FolderType } from '@/lib/types';

export default function SecretDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { token, isLocked, isLoading, masterPasswordSet } = useAuth();
  const id = params.id as string;

  const [secret, setSecret] = useState<Secret | null>(null);
  const [folders, setFolders] = useState<FolderType[]>([]);
  const [editing, setEditing] = useState(false);
  const [dataLoading, setDataLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  // Auth gate
  useEffect(() => {
    if (!isLoading) {
      if (masterPasswordSet === false || isLocked) {
        router.replace('/lock');
      }
    }
  }, [isLoading, isLocked, masterPasswordSet, router]);

  const loadData = useCallback(async () => {
    if (!token) return;
    try {
      const [sRes, fRes] = await Promise.all([
        fetch(`/api/secrets/${id}`, { headers: { Authorization: `Bearer ${token}` } }),
        fetch('/api/folders', { headers: { Authorization: `Bearer ${token}` } }),
      ]);
      if (sRes.ok) {
        setSecret(await sRes.json());
      } else {
        router.replace('/');
        return;
      }
      if (fRes.ok) setFolders(await fRes.json());
    } catch {
      // retry
    } finally {
      setDataLoading(false);
    }
  }, [token, id, router]);

  useEffect(() => {
    if (token) loadData();
  }, [token, loadData]);

  const handleCopy = useCallback(async (text: string, field: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1500);
    } catch {
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1500);
    }
  }, []);

  const handleUpdate = async (data: {
    folderId: string;
    name: string;
    username: string;
    password: string;
    url: string;
    notes: string;
  }) => {
    if (!token) return;
    const res = await fetch(`/api/secrets/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error ?? 'Failed to update secret');
    }
    setEditing(false);
    loadData();
  };

  const handleDelete = async () => {
    if (!token || !confirm('Delete this secret? This cannot be undone.')) return;
    setDeleting(true);
    const res = await fetch(`/api/secrets/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      router.replace(secret ? `/folder/${secret.folderId}` : '/');
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-5 w-5 animate-spin rounded-full border-2 border-accent border-t-transparent" />
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <main className="container-page py-8">
        {/* Breadcrumb */}
        <div className="mb-6 flex items-center gap-2 text-sm text-fg-muted">
          <Link href="/" className="hover:text-fg transition-colors no-underline">
            Dashboard
          </Link>
          <span>/</span>
          {secret && (
            <Link
              href={`/folder/${secret.folderId}`}
              className="hover:text-fg transition-colors no-underline"
            >
              {folders.find((f) => f.id === secret.folderId)?.name ?? 'Folder'}
            </Link>
          )}
          <span>/</span>
          <span className="text-fg">{secret?.name}</span>
        </div>

        {dataLoading ? (
          <div className="h-64 animate-pulse rounded-card bg-surface-raised" />
        ) : editing && secret ? (
          /* Edit mode */
          <div className="rounded-card border border-border-hairline bg-surface-raised p-5">
            <SecretForm
              folders={folders}
              initial={secret}
              onSubmit={handleUpdate}
              onCancel={() => setEditing(false)}
              submitLabel="Save Changes"
            />
          </div>
        ) : secret ? (
          /* View mode */
          <div className="rounded-card border border-border-hairline bg-surface-raised">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border-hairline px-5 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-muted text-accent">
                  <Globe size={20} strokeWidth={1.5} />
                </div>
                <div>
                  <h1 className="font-display text-xl font-semibold text-fg">{secret.name}</h1>
                  <p className="text-sm text-fg-muted">{secret.username}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setEditing(true)}
                  className="inline-flex items-center gap-1.5 rounded-btn border border-border px-3 py-1.5 text-sm font-medium text-fg-muted hover:text-fg hover:bg-surface-hover transition-colors"
                >
                  <Pencil size={14} strokeWidth={1.5} />
                  Edit
                </button>
                <button
                  onClick={handleDelete}
                  disabled={deleting}
                  className="inline-flex items-center gap-1.5 rounded-btn border border-danger/30 px-3 py-1.5 text-sm font-medium text-danger hover:bg-danger-muted disabled:opacity-50 transition-colors"
                >
                  <Trash2 size={14} strokeWidth={1.5} />
                  Delete
                </button>
              </div>
            </div>

            {/* Fields */}
            <div className="divide-y divide-border-hairline">
              {/* Username */}
              <div className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <span className="text-sm font-medium text-fg-muted w-24 shrink-0">Username</span>
                <div className="flex flex-1 items-center gap-2">
                  <span className="text-sm text-fg">{secret.username}</span>
                  <button
                    onClick={() => handleCopy(secret.username, 'username')}
                    className="inline-flex h-6 w-6 items-center justify-center rounded-sm text-fg-muted hover:text-fg hover:bg-surface-hover transition-colors"
                    aria-label="Copy username"
                  >
                    {copiedField === 'username' ? (
                      <Check size={13} strokeWidth={1.5} className="text-success" />
                    ) : (
                      <Copy size={13} strokeWidth={1.5} />
                    )}
                  </button>
                </div>
              </div>

              {/* Password */}
              <div className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <span className="text-sm font-medium text-fg-muted w-24 shrink-0">Password</span>
                <div className="flex-1 max-w-md">
                  <PasswordField value={secret.password} readOnly label="" name="detail-password" />
                </div>
              </div>

              {/* URL */}
              {secret.url && (
                <div className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                  <span className="text-sm font-medium text-fg-muted w-24 shrink-0">URL</span>
                  <div className="flex flex-1 items-center gap-2 min-w-0">
                    <span className="truncate text-sm text-fg">{secret.url}</span>
                    <button
                      onClick={() => handleCopy(secret.url!, 'url')}
                      className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-sm text-fg-muted hover:text-fg hover:bg-surface-hover transition-colors"
                      aria-label="Copy URL"
                    >
                      {copiedField === 'url' ? (
                        <Check size={13} strokeWidth={1.5} className="text-success" />
                      ) : (
                        <Copy size={13} strokeWidth={1.5} />
                      )}
                    </button>
                  </div>
                </div>
              )}

              {/* Folder */}
              <div className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <span className="text-sm font-medium text-fg-muted w-24 shrink-0">Folder</span>
                <Link
                  href={`/folder/${secret.folderId}`}
                  className="flex items-center gap-1.5 text-sm text-fg-muted hover:text-fg transition-colors no-underline"
                >
                  <Folder size={14} strokeWidth={1.5} />
                  {folders.find((f) => f.id === secret.folderId)?.name ?? 'Unknown'}
                </Link>
              </div>

              {/* Notes */}
              {secret.notes && (
                <div className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-start sm:justify-between">
                  <span className="text-sm font-medium text-fg-muted w-24 shrink-0">Notes</span>
                  <p className="flex-1 text-sm text-fg whitespace-pre-wrap break-words">{secret.notes}</p>
                </div>
              )}

              {/* Timestamps */}
              <div className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <span className="text-sm font-medium text-fg-muted w-24 shrink-0">Updated</span>
                <div className="flex items-center gap-1.5 text-xs text-fg-subtle">
                  <Clock size={12} strokeWidth={1.5} />
                  {new Date(secret.updatedAt).toLocaleString()}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="rounded-card border border-border-hairline bg-surface-raised p-12 text-center">
            <p className="text-sm text-fg-muted">Secret not found.</p>
            <Link href="/" className="mt-2 inline-block text-sm text-accent hover:underline">
              Back to Dashboard
            </Link>
          </div>
        )}
      </main>
    </>
  );
}

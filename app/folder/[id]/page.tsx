'use client';

import { useEffect, useState, useCallback } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/lib/contexts/AuthContext';
import { Navbar } from '@/components/Navbar';
import { SecretListItem } from '@/components/SecretListItem';
import { AddSecretButton } from '@/components/AddSecretButton';
import { SecretForm } from '@/components/SecretForm';
import { ArrowLeft, Folder, Pencil, Trash2 } from 'lucide-react';
import type { Folder as FolderType, Secret } from '@/lib/types';

export default function FolderPage() {
  const params = useParams();
  const router = useRouter();
  const { token, isLocked, isLoading, masterPasswordSet } = useAuth();
  const id = params.id as string;

  const [folder, setFolder] = useState<FolderType | null>(null);
  const [secrets, setSecrets] = useState<Secret[]>([]);
  const [allFolders, setAllFolders] = useState<FolderType[]>([]);
  const [dataLoading, setDataLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingFolder, setEditingFolder] = useState(false);
  const [folderName, setFolderName] = useState('');
  const [deleting, setDeleting] = useState(false);

  // Auth gate
  useEffect(() => {
    if (!isLoading) {
      if (masterPasswordSet === false || isLocked) {
        router.replace('/lock');
      }
    }
  }, [isLoading, isLocked, masterPasswordSet, router]);

  const loadData = useCallback(async () => {
    if (!token || id === 'new') return;
    try {
      const [fRes, sRes, afRes] = await Promise.all([
        fetch(`/api/folders/${id}`, { headers: { Authorization: `Bearer ${token}` } }),
        fetch(`/api/folders/${id}/secrets`, { headers: { Authorization: `Bearer ${token}` } }),
        fetch('/api/folders', { headers: { Authorization: `Bearer ${token}` } }),
      ]);
      if (fRes.ok) {
        const f = await fRes.json();
        setFolder(f);
        setFolderName(f.name);
      } else {
        router.replace('/');
        return;
      }
      if (sRes.ok) setSecrets(await sRes.json());
      if (afRes.ok) setAllFolders(await afRes.json());
    } catch {
      // retry on next render
    } finally {
      setDataLoading(false);
    }
  }, [token, id, router]);

  useEffect(() => {
    if (token) loadData();
  }, [token, loadData]);

  const handleAddSecret = async (data: {
    folderId: string;
    name: string;
    username: string;
    password: string;
    url: string;
    notes: string;
  }) => {
    if (!token) return;
    const res = await fetch(`/api/folders/${id}/secrets`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error ?? 'Failed to create secret');
    }
    setShowForm(false);
    loadData();
  };

  const handleRenameFolder = async () => {
    if (!token || !folderName.trim() || folderName.trim() === folder?.name) {
      setEditingFolder(false);
      return;
    }
    await fetch(`/api/folders/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ name: folderName.trim() }),
    });
    setEditingFolder(false);
    loadData();
  };

  const handleDeleteFolder = async () => {
    if (!token || !confirm(`Delete folder "${folder?.name}" and all its secrets? This cannot be undone.`)) return;
    setDeleting(true);
    await fetch(`/api/folders/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    router.replace('/');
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
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-1.5 text-sm text-fg-muted hover:text-fg transition-colors no-underline"
        >
          <ArrowLeft size={15} strokeWidth={1.5} />
          Back to Dashboard
        </Link>

        {dataLoading ? (
          <div className="space-y-4">
            <div className="h-8 w-48 animate-pulse rounded bg-surface-raised" />
            <div className="h-64 animate-pulse rounded-card bg-surface-raised" />
          </div>
        ) : (
          <>
            {/* Folder header */}
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-muted text-accent">
                  <Folder size={20} strokeWidth={1.5} />
                </div>
                {editingFolder ? (
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={folderName}
                      onChange={(e) => setFolderName(e.target.value)}
                      onKeyDown={(e) => { if (e.key === 'Enter') handleRenameFolder(); if (e.key === 'Escape') setEditingFolder(false); }}
                      autoFocus
                      className="rounded-input border border-accent bg-surface-raised py-1.5 px-3 text-lg font-semibold text-fg focus:outline-none"
                    />
                    <button
                      onClick={handleRenameFolder}
                      className="text-sm text-accent hover:underline"
                    >
                      Save
                    </button>
                  </div>
                ) : (
                  <>
                    <h1 className="font-display text-2xl font-semibold text-fg">{folder?.name}</h1>
                    <button
                      onClick={() => { setEditingFolder(true); setFolderName(folder?.name ?? ''); }}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-btn text-fg-muted hover:text-fg hover:bg-surface-hover transition-colors"
                      aria-label="Rename folder"
                    >
                      <Pencil size={14} strokeWidth={1.5} />
                    </button>
                  </>
                )}
              </div>
              <div className="flex items-center gap-2">
                <AddSecretButton onClick={() => setShowForm(true)} />
                <button
                  onClick={handleDeleteFolder}
                  disabled={deleting}
                  className="inline-flex items-center gap-1.5 rounded-btn border border-danger/30 px-3 py-2 text-sm font-medium text-danger hover:bg-danger-muted disabled:opacity-50 transition-colors"
                >
                  <Trash2 size={14} strokeWidth={1.5} />
                  Delete
                </button>
              </div>
            </div>

            {/* Add secret form */}
            {showForm && (
              <div className="mb-6 rounded-card border border-border-hairline bg-surface-raised p-5">
                <SecretForm
                  folders={allFolders}
                  initial={{ folderId: id }}
                  onSubmit={handleAddSecret}
                  onCancel={() => setShowForm(false)}
                  submitLabel="Add Secret"
                />
              </div>
            )}

            {/* Secrets list */}
            {secrets.length === 0 && !showForm ? (
              <div className="rounded-card border border-border-hairline bg-surface-raised p-12 text-center">
                <Folder size={32} strokeWidth={1} className="mx-auto mb-4 text-fg-subtle" />
                <p className="mb-2 text-sm font-medium text-fg-muted">No secrets in this folder yet</p>
                <p className="mb-4 text-sm text-fg-subtle">Add your first secret to get started</p>
                <AddSecretButton onClick={() => setShowForm(true)} />
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                {secrets.map((s) => (
                  <SecretListItem key={s.id} secret={s} />
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </>
  );
}

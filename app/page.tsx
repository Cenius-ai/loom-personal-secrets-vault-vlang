'use client';

import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/lib/contexts/AuthContext';
import { useSearch } from '@/lib/contexts/SearchContext';
import { Navbar } from '@/components/Navbar';
import { FolderCard } from '@/components/FolderCard';
import { RecentSecretsList } from '@/components/RecentSecretsList';
import { SearchBar } from '@/components/SearchBar';
import { Plus, Search } from 'lucide-react';
import type { Folder, Secret } from '@/lib/types';

export default function DashboardPage() {
  const router = useRouter();
  const { token, isLocked, isLoading, masterPasswordSet } = useAuth();
  const { query, clearQuery } = useSearch();

  const [folders, setFolders] = useState<Folder[]>([]);
  const [secrets, setSecrets] = useState<Secret[]>([]);
  const [searchResults, setSearchResults] = useState<Secret[]>([]);
  const [searching, setSearching] = useState(false);
  const [dataLoading, setDataLoading] = useState(true);

  // Auth gate — redirect if not authenticated
  useEffect(() => {
    if (isLoading) return;
    if (masterPasswordSet === false || isLocked) {
      router.replace('/lock');
    }
  }, [isLoading, isLocked, masterPasswordSet, router]);

  // Load data once authenticated
  const loadData = useCallback(async () => {
    if (!token) return;
    try {
      const [fRes, sRes] = await Promise.all([
        fetch('/api/folders', { headers: { Authorization: `Bearer ${token}` } }),
        fetch('/api/secrets', { headers: { Authorization: `Bearer ${token}` } }),
      ]);
      if (fRes.ok) setFolders(await fRes.json());
      if (sRes.ok) setSecrets(await sRes.json());
    } catch {
      // silently retry on next render
    } finally {
      setDataLoading(false);
    }
  }, [token]);

  useEffect(() => {
    if (token) loadData();
  }, [token, loadData]);

  // Search
  useEffect(() => {
    if (!query.trim()) {
      setSearchResults([]);
      setSearching(false);
      return;
    }
    setSearching(true);
    const t = setTimeout(async () => {
      if (!token) return;
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.ok) setSearchResults(await res.json());
      } catch {
        // ignore
      }
    }, 200);
    return () => clearTimeout(t);
  }, [query, token]);

  // ── Guard: render nothing until auth is resolved and user is authenticated ──
  if (isLoading || masterPasswordSet === null || isLocked || masterPasswordSet === false || !token) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-5 w-5 animate-spin rounded-full border-2 border-accent border-t-transparent" />
      </div>
    );
  }

  // ── Authenticated — render full dashboard ──

  const folderCounts = new Map<string, number>();
  for (const s of secrets) {
    folderCounts.set(s.folderId, (folderCounts.get(s.folderId) ?? 0) + 1);
  }

  const recent = [...secrets].sort(
    (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
  );

  return (
    <>
      <Navbar />
      <main className="container-page py-8">
        {/* Header */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-display text-2xl font-semibold text-fg">Dashboard</h1>
            <p className="mt-1 text-sm text-fg-muted">
              {folders.length} folders · {secrets.length} secrets
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="sm:hidden flex-1">
              <SearchBar />
            </div>
            <Link
              href="/folder/new"
              className="inline-flex items-center gap-2 rounded-btn bg-accent px-4 py-2.5 text-sm font-semibold text-accent-fg hover:brightness-105 transition-all no-underline"
            >
              <Plus size={16} strokeWidth={2} />
              New Folder
            </Link>
          </div>
        </div>

        {/* Search results */}
        {searching && (
          <section className="mb-8">
            <div className="mb-4 flex items-center gap-2">
              <Search size={16} strokeWidth={1.5} className="text-fg-muted" />
              <h2 className="font-display text-lg font-semibold text-fg">Search results</h2>
              <span className="text-sm text-fg-muted">({searchResults.length} found)</span>
              <button onClick={clearQuery} className="ml-auto text-sm text-fg-muted hover:text-fg transition-colors">
                Clear
              </button>
            </div>
            {searchResults.length === 0 ? (
              <div className="rounded-card border border-border-hairline bg-surface-raised p-6 text-center">
                <p className="text-sm text-fg-muted">No secrets match &ldquo;{query}&rdquo;</p>
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                {searchResults.map((s) => (
                  <Link
                    key={s.id}
                    href={`/secret/${s.id}`}
                    className="group flex items-center gap-4 rounded-card border border-border-hairline bg-surface-raised px-4 py-3 transition-colors hover:border-accent/40 hover:bg-surface-hover no-underline"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-fg">{s.name}</p>
                      <p className="truncate text-xs text-fg-muted">{s.username}</p>
                    </div>
                    <span className="shrink-0 text-xs text-fg-subtle">
                      {folders.find((f) => f.id === s.folderId)?.name ?? '—'}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Folders */}
        <section className="mb-10">
          <h2 className="mb-4 font-display text-lg font-semibold text-fg">Folders</h2>
          {dataLoading ? (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-24 animate-pulse rounded-card bg-surface-raised" />
              ))}
            </div>
          ) : folders.length === 0 ? (
            <div className="rounded-card border border-border-hairline bg-surface-raised p-8 text-center">
              <p className="text-sm text-fg-muted">No folders yet. Create one to start organizing your secrets.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {folders.map((f) => (
                <FolderCard key={f.id} folder={f} secretCount={folderCounts.get(f.id) ?? 0} />
              ))}
            </div>
          )}
        </section>

        {/* Recent secrets */}
        <section>
          <h2 className="mb-4 font-display text-lg font-semibold text-fg">Recent Secrets</h2>
          {dataLoading ? (
            <div className="flex flex-col gap-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-14 animate-pulse rounded-card bg-surface-raised" />
              ))}
            </div>
          ) : (
            <RecentSecretsList secrets={recent} folders={folders} />
          )}
        </section>
      </main>
    </>
  );
}

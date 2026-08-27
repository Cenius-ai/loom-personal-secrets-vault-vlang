'use client';

import Link from 'next/link';
import { Clock, Globe } from 'lucide-react';
import type { Secret, Folder } from '@/lib/types';

export function RecentSecretsList({
  secrets,
  folders,
}: {
  secrets: Secret[];
  folders: Folder[];
}) {
  const folderMap = new Map(folders.map((f) => [f.id, f.name]));

  if (secrets.length === 0) {
    return (
      <div className="rounded-card border border-border-hairline bg-surface-raised p-6 text-center">
        <p className="text-sm text-fg-muted">No secrets yet. Create your first secret inside a folder.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      {secrets.slice(0, 5).map((secret) => (
        <Link
          key={secret.id}
          href={`/secret/${secret.id}`}
          className="group flex items-center gap-3 rounded-card border border-border-hairline bg-surface-raised px-4 py-3 transition-colors hover:border-accent/40 hover:bg-surface-hover no-underline"
        >
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-surface-hover text-fg-muted group-hover:text-accent transition-colors">
            <Globe size={15} strokeWidth={1.5} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-fg">{secret.name}</p>
            <p className="truncate text-xs text-fg-muted">
              {secret.username}
              <span className="mx-1.5 text-fg-subtle">·</span>
              {folderMap.get(secret.folderId) ?? 'Unknown'}
            </p>
          </div>
          <div className="flex items-center gap-1 text-xs text-fg-subtle">
            <Clock size={12} strokeWidth={1.5} />
            <span>{formatRelative(secret.updatedAt)}</span>
          </div>
        </Link>
      ))}
    </div>
  );
}

function formatRelative(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  return new Date(iso).toLocaleDateString();
}

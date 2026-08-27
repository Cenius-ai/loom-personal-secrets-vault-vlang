'use client';

import Link from 'next/link';
import { ChevronRight, Globe } from 'lucide-react';
import type { Secret } from '@/lib/types';

export function SecretListItem({ secret }: { secret: Secret }) {
  return (
    <Link
      href={`/secret/${secret.id}`}
      className="group flex items-center gap-4 rounded-card border border-border-hairline bg-surface-raised px-4 py-3.5 transition-colors hover:border-accent/40 hover:bg-surface-hover no-underline"
    >
      {/* Icon */}
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface-hover text-fg-muted group-hover:text-accent transition-colors">
        <Globe size={17} strokeWidth={1.5} />
      </div>

      {/* Info */}
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-fg">{secret.name}</p>
        <p className="truncate text-xs text-fg-muted">{secret.username}</p>
      </div>

      {/* URL indicator */}
      {secret.url && (
        <span className="hidden sm:inline-block max-w-[120px] truncate text-xs text-fg-subtle">
          {new URL(secret.url).hostname}
        </span>
      )}

      <ChevronRight size={15} strokeWidth={1.5} className="shrink-0 text-fg-subtle group-hover:text-fg-muted transition-colors" />
    </Link>
  );
}

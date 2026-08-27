'use client';

import Link from 'next/link';
import { Folder } from 'lucide-react';
import type { Folder as FolderType } from '@/lib/types';

export function FolderCard({ folder, secretCount }: { folder: FolderType; secretCount: number }) {
  return (
    <Link
      href={`/folder/${folder.id}`}
      className="group flex flex-col gap-3 rounded-card border border-border-hairline bg-surface-raised p-5 transition-colors hover:border-accent/40 hover:bg-surface-hover no-underline"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-muted text-accent">
          <Folder size={20} strokeWidth={1.5} />
        </div>
        <div className="min-w-0">
          <h3 className="truncate font-display text-base font-semibold text-fg">
            {folder.name}
          </h3>
          <p className="text-sm text-fg-muted">
            {secretCount} {secretCount === 1 ? 'secret' : 'secrets'}
          </p>
        </div>
      </div>
    </Link>
  );
}

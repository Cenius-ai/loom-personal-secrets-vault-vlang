'use client';

import { Plus } from 'lucide-react';

export function AddSecretButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="inline-flex items-center gap-2 rounded-btn bg-accent px-4 py-2.5 text-sm font-semibold text-accent-fg hover:brightness-105 transition-all"
    >
      <Plus size={16} strokeWidth={2} />
      Add Secret
    </button>
  );
}

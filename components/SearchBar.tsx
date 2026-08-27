'use client';

import { useSearch } from '@/lib/contexts/SearchContext';
import { Search, X } from 'lucide-react';

export function SearchBar() {
  const { query, setQuery, clearQuery } = useSearch();

  return (
    <div className="relative flex-1 max-w-xs">
      <Search
        size={14}
        strokeWidth={1.5}
        className="absolute left-2.5 top-1/2 -translate-y-1/2 text-fg-subtle pointer-events-none"
      />
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search secrets…"
        className="w-full rounded-input border border-border bg-surface-raised py-1.5 pl-8 pr-7 text-sm text-fg placeholder:text-fg-subtle focus:border-accent focus:outline-none transition-colors"
      />
      {query && (
        <button
          onClick={clearQuery}
          className="absolute right-1.5 top-1/2 -translate-y-1/2 text-fg-muted hover:text-fg p-0.5"
          aria-label="Clear search"
        >
          <X size={13} strokeWidth={1.5} />
        </button>
      )}
    </div>
  );
}

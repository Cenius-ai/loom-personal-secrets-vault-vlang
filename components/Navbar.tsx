'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import { useAuth } from '@/lib/contexts/AuthContext';
import { useTheme } from '@/lib/contexts/ThemeContext';
import { useSearch } from '@/lib/contexts/SearchContext';
import { SearchBar } from './SearchBar';
import {
  FolderOpen,
  Settings,
  Info,
  Sun,
  Moon,
  LogOut,
  Menu,
  X,
  Lock,
} from 'lucide-react';

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { token, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { clearQuery } = useSearch();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Hide navbar on lock screen
  if (pathname === '/lock') return null;

  const isAuthed = !!token;

  const handleLogout = () => {
    logout();
    clearQuery();
    router.push('/lock');
  };

  const navLinks = isAuthed
    ? [
        { href: '/', label: 'Dashboard', icon: FolderOpen },
        { href: '/settings', label: 'Settings', icon: Settings },
        { href: '/about', label: 'About', icon: Info },
      ]
    : [
        { href: '/about', label: 'About', icon: Info },
      ];

  return (
    <header className="sticky top-0 z-40 border-b border-border-hairline bg-surface/80 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
        {/* Logo */}
        <Link
          href={isAuthed ? '/' : '/lock'}
          className="flex items-center gap-2 font-display text-lg font-semibold tracking-tight text-fg no-underline"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent text-accent-fg text-sm font-bold">
            L
          </span>
          Loom
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {isAuthed && <SearchBar />}
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`inline-flex items-center gap-1.5 rounded-btn px-3 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-accent-muted text-accent'
                    : 'text-fg-muted hover:text-fg hover:bg-surface-hover'
                }`}
              >
                <link.icon size={15} strokeWidth={1.5} />
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-1 md:flex">
          <button
            onClick={toggleTheme}
            className="inline-flex h-8 w-8 items-center justify-center rounded-btn text-fg-muted hover:text-fg hover:bg-surface-hover transition-colors"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun size={16} strokeWidth={1.5} /> : <Moon size={16} strokeWidth={1.5} />}
          </button>

          {isAuthed && (
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-btn px-3 py-1.5 text-sm font-medium text-fg-muted hover:text-danger hover:bg-danger-muted transition-colors"
            >
              <LogOut size={15} strokeWidth={1.5} />
              Lock
            </button>
          )}
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="inline-flex h-8 w-8 items-center justify-center rounded-btn text-fg-muted hover:text-fg md:hidden"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-border-hairline bg-surface px-4 pb-4 md:hidden">
          {isAuthed && (
            <div className="py-3">
              <SearchBar />
            </div>
          )}
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`inline-flex items-center gap-2 rounded-btn px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-accent-muted text-accent'
                      : 'text-fg-muted hover:text-fg hover:bg-surface-hover'
                  }`}
                >
                  <link.icon size={16} strokeWidth={1.5} />
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-3 flex items-center gap-2 border-t border-border-hairline pt-3">
            <button
              onClick={toggleTheme}
              className="inline-flex items-center gap-2 rounded-btn px-3 py-2 text-sm font-medium text-fg-muted hover:text-fg hover:bg-surface-hover transition-colors"
            >
              {theme === 'dark' ? <Sun size={15} strokeWidth={1.5} /> : <Moon size={15} strokeWidth={1.5} />}
              {theme === 'dark' ? 'Light mode' : 'Dark mode'}
            </button>
            {isAuthed && (
              <button
                onClick={() => { handleLogout(); setMobileOpen(false); }}
                className="inline-flex items-center gap-2 rounded-btn px-3 py-2 text-sm font-medium text-fg-muted hover:text-danger hover:bg-danger-muted transition-colors"
              >
                <Lock size={15} strokeWidth={1.5} />
                Lock vault
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

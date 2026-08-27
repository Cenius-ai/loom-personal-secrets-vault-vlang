'use client';

import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Info, Shield, Folder, Search, Palette, Lock } from 'lucide-react';

const features = [
  {
    icon: Folder,
    title: 'Folder Organization',
    description: 'Group your secrets into folders — Work, Personal, Finance, or any structure that fits your life.',
  },
  {
    icon: Lock,
    title: 'Master Password Lock',
    description: 'A single master password protects access to your vault. Set it once and unlock each session.',
  },
  {
    icon: Search,
    title: 'Instant Search',
    description: 'Search across all secrets by name or username. Results appear as you type.',
  },
  {
    icon: Palette,
    title: 'Light & Dark Mode',
    description: 'Choose the theme that is easiest on your eyes. Dark by default with a warm slate palette.',
  },
  {
    icon: Shield,
    title: 'Local Storage',
    description: 'All data lives in a JSON file on your machine. No cloud, no sync, no external services.',
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="container-page py-8">
        {/* Hero */}
        <div className="mb-12 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent-muted text-accent">
            <Info size={28} strokeWidth={1.5} />
          </div>
          <h1 className="mb-3 font-display text-3xl font-semibold text-fg">About Loom</h1>
          <p className="mx-auto max-w-lg text-fg-muted leading-relaxed">
            A personal secrets vault built for demonstration. Loom lets you organize passwords,
            API keys, and any sensitive text inside folders — protected by a master password.
          </p>
        </div>

        {/* Features grid */}
        <div className="mb-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-card border border-border-hairline bg-surface-raised p-5"
            >
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-accent-muted text-accent">
                <f.icon size={18} strokeWidth={1.5} />
              </div>
              <h3 className="mb-1.5 font-display text-base font-semibold text-fg">{f.title}</h3>
              <p className="text-sm text-fg-muted leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>

        {/* Disclaimer */}
        <div className="rounded-card border border-border-hairline bg-surface-raised p-6 text-center">
          <h3 className="mb-2 font-display text-lg font-semibold text-fg">Important Note</h3>
          <p className="text-sm text-fg-muted leading-relaxed max-w-md mx-auto">
            Loom is a demonstration application. It does not perform real encryption and is not
            intended for production use. For real password management, consider established tools
            like Bitwarden, 1Password, or KeePassXC.
          </p>
        </div>

        {/* Footer */}
        <div className="mt-12 border-t border-border-hairline pt-6 text-center">
          <p className="text-xs text-fg-subtle">
            Loom v1.0 · Built with Next.js &amp; Tailwind CSS
          </p>
        </div>
      </main>
    </>
  );
}

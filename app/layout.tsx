import type { Metadata } from 'next';
import { Schibsted_Grotesk, Inter } from 'next/font/google';
import { Providers } from './providers';
import './globals.css';

const display = Schibsted_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const body = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Loom — Personal Secrets Vault',
  description: 'A personal password and secrets manager. Organize your credentials inside folders, with a master-password lock and full search.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="min-h-screen bg-surface text-fg antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

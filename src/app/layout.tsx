import type { Metadata } from 'next';
import './globals.css';
import { DocsSidebar } from '@/components/DocsSidebar';
import { DocsShell } from '@/components/DocsShell';

export const metadata: Metadata = {
  title: 'Axonwall Documentation',
  description:
    'The single source of Axonwall documentation. Guides for the pure-Go PID 1 firewall and Zero-Shell UEFI UKI.',
  metadataBase: new URL('https://docs.axonwall.com'),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#080c14] text-zinc-100 antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-[100] focus:rounded-lg focus:bg-zinc-900 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-emerald-300"
        >
          Skip to content
        </a>
        <DocsShell
          brandLink={
            <a href="/" className="flex items-center gap-2">
              <span className="text-base font-bold tracking-tight text-white">Axonwall</span>
              <span className="rounded border border-emerald-500/30 bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[11px] font-semibold uppercase text-emerald-300">
                Docs
              </span>
            </a>
          }
          sidebar={<DocsSidebar />}
        >
          {children}
        </DocsShell>
      </body>
    </html>
  );
}

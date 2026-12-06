import type { Metadata } from 'next';
import './globals.css';
import { DocsSidebar } from '@/components/DocsSidebar';

export const metadata: Metadata = {
  title: 'Axonwall Documentation',
  description:
    'The single source of Axonwall documentation. Guides migrate here from axonwall.com and the axonwall monorepo.',
  metadataBase: new URL('https://docs.axonwall.com'),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-zinc-950 text-zinc-100 antialiased">
        <div className="mx-auto flex w-full max-w-7xl">
          {/* Desktop sidebar, driven by nav.yaml (hidden on small screens). */}
          <div className="hidden w-72 shrink-0 md:block">
            <div className="sticky top-0 h-screen overflow-y-auto py-8 pr-6">
              <div className="mb-6 px-2">
                <a href="/" className="text-lg font-bold tracking-tight text-zinc-100">
                  Axonwall
                </a>{' '}
                <span className="rounded border border-emerald-500/20 bg-emerald-500/10 px-1.5 py-0.5 font-mono text-xs font-semibold uppercase text-emerald-300">
                  Docs
                </span>
              </div>
              <DocsSidebar />
            </div>
          </div>
          <main className="min-w-0 flex-1 px-6 py-12">
            <div className="mx-auto w-full max-w-3xl">{children}</div>
          </main>
        </div>
      </body>
    </html>
  );
}

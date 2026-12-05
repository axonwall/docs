import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@/lib/canonical';
import IndexGuide from '@/content/docs/index.mdx';

export const metadata: Metadata = {
  title: 'Axonwall Documentation',
  description:
    'The single source of Axonwall documentation. Guides migrate here from axonwall.com and the axonwall monorepo.',
  // Canonical URL decision (Dec 5, 2026): axonwall.com/docs stays canonical.
  // docs.axonwall.com is this repo's own deploy target; its pages point at
  // the corresponding axonwall.com/docs path. No hard redirect in this PR.
  alternates: { canonical: canonicalDocsUrl('/') },
};

export default function DocsHome() {
  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-12">
      <div className="mdx-content">
        <IndexGuide />
      </div>
    </main>
  );
}

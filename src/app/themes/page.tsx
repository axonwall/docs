import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@/lib/canonical';
import { RELEASE_TAG } from '@/lib/release';
import Guide from '@/content/docs/themes.mdx';

export const metadata: Metadata = {
  title: 'Theme Customization & Repositories | Axonwall Documentation',
  description: 'Comprehensive guide for authoring custom themes, hosting multi-theme Git repositories, and importing color palettes in Axonwall and Winnegans.',
  alternates: { canonical: canonicalDocsUrl('/themes') },
};

export default function ThemesGuide() {
  return (
    <div className="mdx-content">
      <Guide />
    </div>
  );
}

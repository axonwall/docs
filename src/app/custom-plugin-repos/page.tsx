import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@/lib/canonical';
import Guide from '@/content/docs/custom-plugin-repos.mdx';

export const metadata: Metadata = {
  title: 'Custom plugin repos | Axonwall Documentation',
  description:
    'Build and publish your own Axonwall plugin repo: the worked example, the authoring guide, and the specification — plus the status of appliance-side registration.',
  alternates: { canonical: canonicalDocsUrl('/custom-plugin-repos') },
};

export default function CustomPluginReposGuide() {
  return (
    <div className="mdx-content">
      <Guide />
    </div>
  );
}

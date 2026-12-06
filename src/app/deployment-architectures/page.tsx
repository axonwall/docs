import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@/lib/canonical';
import Guide from '@/content/docs/deployment-architectures.mdx';

export const metadata: Metadata = {
  title: 'Axonwall Deployment Architectures | Axonwall Documentation',
  description:
    'Tier comparison for Axonwall deployments: home-lab all-in-one, midrange cluster, and production data center HA.',
  alternates: { canonical: canonicalDocsUrl('/deployment-architectures') },
};

export default function DeploymentArchitecturesGuide() {
  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-12">
      <div className="mdx-content">
        <Guide />
      </div>
    </main>
  );
}

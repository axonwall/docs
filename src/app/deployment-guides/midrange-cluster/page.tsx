import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@/lib/canonical';
import { RELEASE_TAG } from '@/lib/release';
import Guide from '@/content/docs/deployment-guides-midrange-cluster.mdx';

export const metadata: Metadata = {
  title: 'Midrange Multi-Host Cluster Setup Guide (Config + vUKI, Vault & K3s/Storage Fleet) | Axonwall Documentation',
  description: 'Step-by-step setup guide for a midrange Axonwall deployment: one host for configuration and virtualized Edge UKI (zeus), one dedicated Vault host for S3 Compliance WORM backups, and many Barebones K3s + Storage hosts.',
  alternates: { canonical: canonicalDocsUrl('/deployment-guides/midrange-cluster') },
};

export default function DeploymentGuidesMidrangeClusterGuide() {
  return (
    <div className="mdx-content">
      <Guide />
    </div>
  );
}

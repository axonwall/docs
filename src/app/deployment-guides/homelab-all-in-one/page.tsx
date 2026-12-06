import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@/lib/canonical';
import { RELEASE_TAG } from '@/lib/release';
import Guide from '@/content/docs/deployment-guides-homelab-all-in-one.mdx';

export const metadata: Metadata = {
  title: 'Home-Lab All-in-One Setup Guide (Virtualized UKI zeus + Full Stack) | Axonwall Documentation',
  description: 'Complete step-by-step guide to deploying Axonwall on a single host (ichabod) with a virtualized Edge UKI perimeter firewall (zeus, 10.11.5.3 / VIP 10.11.5.1), ZFS NAS, K3s, VPN, and automatic Keepalived failover.',
  alternates: { canonical: canonicalDocsUrl('/deployment-guides/homelab-all-in-one') },
};

export default function DeploymentGuidesHomelabAllInOneGuide() {
  return (
    <div className="mdx-content">
      <Guide />
    </div>
  );
}

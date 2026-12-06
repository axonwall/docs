import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@/lib/canonical';
import Guide from '@/content/docs/high-availability.mdx';

export const metadata: Metadata = {
  title: 'High Availability (HA), 2-Host Setup Guide & conntrackd Sync | Axonwall Documentation',
  description:
    'Complete step-by-step guide to configuring two Axonwall hosts in an enterprise Active/Passive High Availability cluster: Keepalived VRRP, conntrackd FTFW state sync, HA PKI mTLS enrollment, Chrony NTP peering, OpenLDAP syncrepl, SQLite WAL streaming, ZFS Send/Recv, and 2-node K3s HA.',
  alternates: { canonical: canonicalDocsUrl('/high-availability') },
};

export default function HighAvailabilityGuide() {
  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-12">
      <div className="mdx-content">
        <Guide />
      </div>
    </main>
  );
}

import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@/lib/canonical';
import { RELEASE_TAG } from '@/lib/release';
import Guide from '@/content/docs/migration.mdx';

export const metadata: Metadata = {
  title: 'Unified Appliance Migration Studio & 9-Vendor Importer | Axonwall Documentation',
  description: `Complete guide to migrating from pfSense, OPNsense, Proxmox VE 8.x, TrueNAS SCALE, Cisco IOS/ASA/FTD, VyOS, MikroTik RouterOS, iptables-save, and firewalld XML to Axonwall ${RELEASE_TAG}: KVM/LXC workload conversion, ZFS pool & dataset import, rule shadowing detection, and non-destructive merge.`,
  alternates: { canonical: canonicalDocsUrl('/migration') },
};

export default function MigrationGuide() {
  return (
    <div className="mdx-content">
      <Guide />
    </div>
  );
}

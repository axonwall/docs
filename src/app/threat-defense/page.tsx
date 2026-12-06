import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@/lib/canonical';
import Guide from '@/content/docs/threat-defense.mdx';

export const metadata: Metadata = {
  title: 'Threat Defense & DNS Sinkhole | Axonwall Documentation',
  description: 'Deep-dive into Axonwall Threat Defense: Dynamic IP blocklists with CIDR interval minimization, Unbound DNS RPZ sinkhole with subdomain pruning, Suricata 7+ IPS, and CrowdSec.',
  alternates: { canonical: canonicalDocsUrl('/threat-defense') },
};

export default function ThreatDefenseGuide() {
  return (
    <div className="mdx-content">
      <Guide />
    </div>
  );
}

import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@/lib/canonical';
import Guide from '@/content/docs/vigilante-cyber-ops.mdx';

export const metadata: Metadata = {
  title: 'Vigilante Cyber Defense, Autonomous SOC & SOAR | Axonwall Documentation',
  description: 'Technical documentation for Vigilante Cyber Defense (core-vigilante): 12 modular K3s security packages, priority -10 nftables SOAR containment, Shannon-entropy ransomware pod freeze, honeytoken deception mesh, ZFS Merkle evidence vault, multi-node CTI federation, and the 106-tool Vigilante MCP server.',
  alternates: { canonical: canonicalDocsUrl('/vigilante-cyber-ops') },
};

export default function VigilanteCyberOpsGuide() {
  return (
    <div className="mdx-content">
      <Guide />
    </div>
  );
}

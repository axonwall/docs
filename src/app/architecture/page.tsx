import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@/lib/canonical';
import { RELEASE_TAG } from '@/lib/release';
import Guide from '@/content/docs/architecture.mdx';

export const metadata: Metadata = {
  title: 'Axonwall Architecture | Linux nftables, 14-Domain YAML & Boot Engines',
  description: `Deep-dive into Axonwall ${RELEASE_TAG} architecture: Linux nftables + eBPF XDP multi-core scaling, Lean Router/NGFW Core defaults, 14 declarative /etc/axonwall/*.yaml domains, Junos-style commit-confirm, A/B Dual-Root, Btrfs + Snapper & ZFSBootMenu updates, and Go daemon IPC.`,
  alternates: { canonical: canonicalDocsUrl('/architecture') },
};

export default function ArchitectureGuide() {
  return (
    <div className="mdx-content">
      <Guide />
    </div>
  );
}

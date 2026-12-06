import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@/lib/canonical';
import Guide from '@/content/docs/proxmox-mini-edge.mdx';

export const metadata: Metadata = {
  title: 'Axonwall Mini EFI Edge NGFW on Proxmox VE | Axonwall Documentation',
  description:
    'Step-by-step guide to deploying a disaggregated two-VM security architecture on Proxmox VE: a Mini EFI Edge NGFW UKI (VM 100) controlled by an internal full Axonwall Hub VM (VM 101).',
  alternates: { canonical: canonicalDocsUrl('/proxmox-mini-edge') },
};

export default function ProxmoxMiniEdgeGuide() {
  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-12">
      <div className="mdx-content">
        <Guide />
      </div>
    </main>
  );
}

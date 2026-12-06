import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@/lib/canonical';
import Guide from '@/content/docs/custom-kernel.mdx';

export const metadata: Metadata = {
  title: 'Custom Hardened Kernels (Universal & Hardware-Stripped) | Axonwall Documentation',
  description: 'Architecture, KSPP hardening matrix, Kubernetes/OpenZFS/nftables/eBPF compatibility, hardware detection, and safe rollback workflows for Axonwall Linux 6.12 LTS kernels.',
  alternates: { canonical: canonicalDocsUrl('/custom-kernel') },
};

export default function CustomKernelGuide() {
  return (
    <div className="mdx-content">
      <Guide />
    </div>
  );
}

import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@/lib/canonical';
import { RELEASE_TAG } from '@/lib/release';
import Guide from '@/content/docs/edge-uki-ngfw.mdx';

export const metadata: Metadata = {
  title: 'Super-Slim Edge NGFW (Single-File UEFI UKI & Pure-Go PID 1) | Axonwall Documentation',
  description: 'Technical documentation for the Axonwall Super-Slim Edge NGFW: a zero-surface, stateless UEFI Unified Kernel Image (UKI) running axonwall-satellite as pure-Go PID 1 with CONFIG_MODULES=n, pure-Go Cloud-Init, Dual-Stack IPv6, and Active-Standby Edge HA.',
  alternates: { canonical: canonicalDocsUrl('/edge-uki-ngfw') },
};

export default function EdgeUkiNgfwGuide() {
  return (
    <div className="mdx-content">
      <Guide />
    </div>
  );
}

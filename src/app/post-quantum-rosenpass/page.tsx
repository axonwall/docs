import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@/lib/canonical';
import Guide from '@/content/docs/post-quantum-rosenpass.mdx';

export const metadata: Metadata = {
  title: 'Post-Quantum Rosenpass Dual-KEM WireGuard VPN | Axonwall Documentation',
  description: 'Protect site-to-site and mesh VPN tunnels against Harvest-Now-Decrypt-Later (HNDL) quantum adversaries using Rosenpass Dual-KEM (Classic McEliece 460896 + ML-KEM-512 / Kyber-512) with in-kernel Linux WireGuard.',
  alternates: { canonical: canonicalDocsUrl('/post-quantum-rosenpass') },
};

export default function PostQuantumRosenpassGuide() {
  return (
    <div className="mdx-content">
      <Guide />
    </div>
  );
}

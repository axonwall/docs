import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@/lib/canonical';
import Guide from '@/content/docs/ghost-in-the-ring-rootkits.mdx';

export const metadata: Metadata = {
  title: 'Host Malware, 5-Hook BPF-LSM & Ghost-in-the-Ring Rootkit Hunter | Axonwall Documentation',
  description: 'Detecting and preventing user-space malware and Ring-0 io_uring, AF_ALG Copy Fail (CVE-2026-31431), & eBPF kernel rootkits using 8 host scanners, 5-hook CO-RE BPF-LSM (s_dev, i_ino) guards, Linux 6.9+ BPF_TOKEN UserNS mediation, /proc/kcore prog_idr inspection, and Silicon PMU LBR.',
  alternates: { canonical: canonicalDocsUrl('/ghost-in-the-ring-rootkits') },
};

export default function GhostInTheRingRootkitsGuide() {
  return (
    <div className="mdx-content">
      <Guide />
    </div>
  );
}

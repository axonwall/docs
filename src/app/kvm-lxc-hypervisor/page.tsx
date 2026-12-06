import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@/lib/canonical';
import Guide from '@/content/docs/kvm-lxc-hypervisor.mdx';

export const metadata: Metadata = {
  title: 'KVM/QEMU Virtual Machines, LXC & Hosted Edge Hypervisor | Axonwall Documentation',
  description: 'Technical documentation for the Axonwall Hypervisor (core-virt): Type-1 KVM/QEMU VMs, OVMF Secure Boot + swtpm TPM 2.0, VirtioFS ZFS shares, CPU Pinning/NUMA/Hugepages, ZFS Zero-Copy Clones & Live Migration, Libvirt XML, Per-VM Security Groups, unprivileged LXC containers, PCIe VFIO/SR-IOV passthrough, and Hosted Edge UKI.',
  alternates: { canonical: canonicalDocsUrl('/kvm-lxc-hypervisor') },
};

export default function KvmLxcHypervisorGuide() {
  return (
    <div className="mdx-content">
      <Guide />
    </div>
  );
}

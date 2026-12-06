import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@/lib/canonical';
import { RELEASE_TAG } from '@/lib/release';
import Guide from '@/content/docs/k3s-kubernetes.mdx';

export const metadata: Metadata = {
  title: 'Kubernetes (K3s), Cilium eBPF CNI, Etcd Snapshots & OpenEBS | Axonwall Documentation',
  description: `Complete guide to running K3s Kubernetes and OpenEBS distributed storage on Axonwall ${RELEASE_TAG}: Cilium eBPF CNI (kube-proxy replacement + Hubble), Browser K9s Live Explorer, Node Roles & Taints Modal, embedded etcd snapshots & S3 backup/restore, automated HA peer join, WireGuard flannel mesh, axonwall-kubeconfig VIP sync, ZFS-LocalPV, and Mayastor NVMe-oF replication.`,
  alternates: { canonical: canonicalDocsUrl('/k3s-kubernetes') },
};

export default function K3sKubernetesGuide() {
  return (
    <div className="mdx-content">
      <Guide />
    </div>
  );
}

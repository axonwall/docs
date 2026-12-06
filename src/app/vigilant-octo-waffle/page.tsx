import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@/lib/canonical';
import { RELEASE_TAG } from '@/lib/release';
import Guide from '@/content/docs/vigilant-octo-waffle.mdx';

export const metadata: Metadata = {
  title: 'Vigilant Octo Waffle (VOW) GitOps & DevSecOps Stack | Axonwall Documentation',
  description: `Turnkey Zero-Trust K3s GitOps and DevSecOps on Axonwall ${RELEASE_TAG}: Argo CD / Flux, Gitea, Tekton, HashiCorp Vault, DefectDojo, Wazuh SIEM, Cilium eBPF, Tetragon, and zero-touch OpenLDAP RBAC.`,
  alternates: { canonical: canonicalDocsUrl('/vigilant-octo-waffle') },
};

export default function VigilantOctoWaffleGuide() {
  return (
    <div className="mdx-content">
      <Guide />
    </div>
  );
}

import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@/lib/canonical';
import Guide from '@/content/docs/headscale-mesh-vpn.mdx';

export const metadata: Metadata = {
  title: 'Multi-DC Headscale Mesh VPN & HA Coordination | Axonwall Documentation',
  description:
    'Step-by-step guide to deploying a sovereign, HA Headscale coordination server with always-on WAN exposure, site-to-site Axonwall subnet routers, and roaming client access across multiple data centers.',
  alternates: { canonical: canonicalDocsUrl('/headscale-mesh-vpn') },
};

export default function HeadscaleMeshVpnGuide() {
  return (
    <div className="mdx-content">
      <Guide />
    </div>
  );
}

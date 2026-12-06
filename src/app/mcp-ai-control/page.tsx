import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@/lib/canonical';
import Guide from '@/content/docs/mcp-ai-control.mdx';

export const metadata: Metadata = {
  title: 'MCP Security AI Control Plane & Guardrailed Tactical Response | Axonwall Documentation',
  description: 'Technical documentation for the Axonwall Model Context Protocol (MCP) Server: disabled-by-default kill switch, 16 cryptographic scopes, 18 read-only MCP resources, 29 guardrailed MCP tools across Firewall, Observability, Linux 6.9+ BPF_TOKEN_CREATE eBPF + LPM CIDR/SYN-Flood XDP, KVM/LXC Virtualization, K3s Kubernetes, OpenZFS NAS, and 9-Vendor Migration.',
  alternates: { canonical: canonicalDocsUrl('/mcp-ai-control') },
};

export default function McpAiControlGuide() {
  return (
    <div className="mdx-content">
      <Guide />
    </div>
  );
}

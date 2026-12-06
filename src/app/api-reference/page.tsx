import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@/lib/canonical';
import { RELEASE_TAG, RELEASE_VERSION } from '@/lib/release';
import Guide from '@/content/docs/api-reference.mdx';

export const metadata: Metadata = {
  title: 'REST API, Fleet/MCP, Agent Sockets & Terraform Reference | Axonwall Documentation',
  description: `Complete REST/OpenAPI endpoints, Server-Sent Events (SSE) packet streams, Scoped Service Tokens, Central Observability APIs, Fleet & MCP security APIs, Go agent Unix socket IPC, fail-closed plugin guards, and official Terraform / OpenTofu provider for Axonwall ${RELEASE_TAG}.`,
  alternates: { canonical: canonicalDocsUrl('/api-reference') },
};

export default function ApiReferenceGuide() {
  return (
    <div className="mdx-content">
      <Guide />
    </div>
  );
}

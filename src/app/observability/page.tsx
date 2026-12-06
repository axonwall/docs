import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@/lib/canonical';
import Guide from '@/content/docs/observability.mdx';

export const metadata: Metadata = {
  title: 'eBPF Infrastructure, NetFlow/IPFIX & Kubernetes Observability | Axonwall Documentation',
  description: 'Zero-instrumentation eBPF observability and enterprise NetFlow v5/v9, IPFIX (UDP/TCP/TLS 1.3 mTLS) & sFlow v5 telemetry in Axonwall: Ring-0 metrics/logs/traces, dual-stack eBPF self-exporter, pure-Go MMDB GeoIP/ASN, FRR BGP/K3s/conntrack enrichment, FQL ClickHouse SQL pushdown, 95th-pct reports, 7d x 24h baselines, and live NFLOG/SSE streaming.',
  alternates: { canonical: canonicalDocsUrl('/observability') },
};

export default function ObservabilityGuide() {
  return (
    <div className="mdx-content">
      <Guide />
    </div>
  );
}

import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@/lib/canonical';
import Guide from '@/content/docs/threat-harvester.mdx';

export const metadata: Metadata = {
  title: 'Axonwall Blackbox: eBPF Threat-LLM Harvester | Axonwall Documentation',
  description: 'Architecture, pre-disk DLP privacy guardrails, Crypto-PAn anonymization, multi-oracle labeling, and Dual-Track SFT/RLVR JSONL + Apache Parquet corpus export for ebpf-threat-harvester.',
  alternates: { canonical: canonicalDocsUrl('/threat-harvester') },
};

export default function ThreatHarvesterGuide() {
  return (
    <div className="mdx-content">
      <Guide />
    </div>
  );
}

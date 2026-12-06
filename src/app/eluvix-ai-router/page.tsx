import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@/lib/canonical';
import Guide from '@/content/docs/eluvix-ai-router.mdx';

export const metadata: Metadata = {
  title: 'Eluvix Sovereign AI Router, Tokenomics & DLP Guard | Axonwall Documentation',
  description: 'Technical documentation for the Eluvix Sovereign AI Router plugin (eluvix) in /etc/axonwall/system.yaml: Switchyard 4-tier model routing (:8080), PromptGuard injection defense, PrivacyGuard PII/secret DLP tokenization, 8 agent harnesses, and enterprise tokenomics.',
  alternates: { canonical: canonicalDocsUrl('/eluvix-ai-router') },
};

export default function EluvixAiRouterGuide() {
  return (
    <div className="mdx-content">
      <Guide />
    </div>
  );
}

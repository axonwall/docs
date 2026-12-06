import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@/lib/canonical';
import Guide from '@/content/docs/vault-operator-guide.mdx';

export const metadata: Metadata = {
  title: 'Axonwall Vault Edition — Operator Guide | Axonwall Documentation',
  description:
    'Operator guide for the Vault Edition immutable backup appliance: credentials, Kopia and restic setup, retention changes, restore drills, and the caveats that define what the vault does not protect against.',
  alternates: { canonical: canonicalDocsUrl('/vault-operator-guide') },
};

export default function VaultOperatorGuide() {
  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-12">
      <div className="mdx-content">
        <Guide />
      </div>
    </main>
  );
}

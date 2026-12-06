import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@/lib/canonical';
import { RELEASE_TAG } from '@/lib/release';
import Guide from '@/content/docs/hardware-telemetry.mdx';

export const metadata: Metadata = {
  title: 'Hardware Telemetry, Optical DOM & Console Command Runner | Axonwall Documentation',
  description: `Comprehensive hardware telemetry and shell access documentation for Axonwall ${RELEASE_TAG}: Linux HWMON chassis sensor telemetry, SFP+/QSFP optical DOM transceiver monitoring, RBAC Console Command Runner, KVM noVNC consoles, and SSH/serial TUI.`,
  alternates: { canonical: canonicalDocsUrl('/hardware-telemetry') },
};

export default function HardwareTelemetryGuide() {
  return (
    <div className="mdx-content">
      <Guide />
    </div>
  );
}

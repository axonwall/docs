import React from 'react';
import { AlertOctagon, AlertTriangle, Info, Lightbulb } from 'lucide-react';

type CalloutType = 'info' | 'tip' | 'warning' | 'caution';

interface CalloutProps {
  type?: CalloutType;
  title?: string;
  children: React.ReactNode;
}

// Minimal placeholder for the shared component story. The site
// (axonwall.com) owns the full Callout; this one keeps the same four types
// and default titles so MDX content renders identically in both shells.
const STYLES: Record<CalloutType, { box: string; icon: string; title: string }> = {
  info: {
    box: 'border-sky-500/40 bg-sky-500/10',
    icon: 'text-sky-400',
    title: 'Note',
  },
  tip: {
    box: 'border-emerald-500/40 bg-emerald-500/10',
    icon: 'text-emerald-400',
    title: 'Tip',
  },
  warning: {
    box: 'border-amber-500/40 bg-amber-500/10',
    icon: 'text-amber-400',
    title: 'Important',
  },
  caution: {
    box: 'border-rose-500/40 bg-rose-500/10',
    icon: 'text-rose-400',
    title: 'Caution',
  },
};

const ICONS: Record<CalloutType, React.ComponentType<{ className?: string }>> = {
  info: Info,
  tip: Lightbulb,
  warning: AlertTriangle,
  caution: AlertOctagon,
};

export function Callout({ type = 'info', title, children }: CalloutProps) {
  const style = STYLES[type] ?? STYLES.info;
  const Icon = ICONS[type] ?? ICONS.info;
  return (
    <div className={`my-6 rounded-lg border p-4 text-sm leading-relaxed ${style.box}`}>
      <div className="mb-1 flex items-center gap-2 font-semibold">
        <Icon className={`h-4 w-4 shrink-0 ${style.icon}`} />
        <span>{title || style.title}</span>
      </div>
      <div className="space-y-2 pl-6 text-zinc-300">{children}</div>
    </div>
  );
}

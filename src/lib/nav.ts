/**
 * nav.yaml loader: the sidebar manifest at the repo root is the single
 * source for docs navigation (sections, order, anchors, badges).
 *
 * Read at build time by the server-side DocsSidebar. axonwall.com reads
 * the same file from the docs submodule for its own DocsSidebar, so the
 * two sidebars cannot drift.
 */
import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'yaml';

export interface NavEntry {
  title: string;
  slug: string;
  anchor?: string;
  badge?: string;
  status: 'live' | 'planned';
  source?: string;
}

export interface NavSection {
  title: string;
  entries: NavEntry[];
}

export interface NavManifest {
  version: number;
  sections: NavSection[];
}

let cached: NavManifest | null = null;

export function loadNav(): NavManifest {
  if (cached) return cached;
  const file = path.join(process.cwd(), 'nav.yaml');
  const manifest = parse(fs.readFileSync(file, 'utf8')) as NavManifest;
  cached = manifest;
  return manifest;
}

/** Href for a nav entry on the docs site (`/` is the home page). */
export function entryHref(entry: NavEntry): string {
  const base = entry.slug === '' ? '/' : `/${entry.slug}`;
  return entry.anchor ? `${base}#${entry.anchor}` : base;
}

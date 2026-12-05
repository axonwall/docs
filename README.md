# Axonwall Docs

The single source of Axonwall documentation.

Guides live here as **MDX** — Markdown for the prose, MDX components
(`Callout`, `CodeBlock`, ...) for the interactive pieces. This repo is the
one content source; the two consumers render from it:

- **axonwall.com** — the public site submodules this repo at `docs/` and
  renders the guides into the existing site shell at `axonwall.com/docs`.
- **docs.axonwall.com** — this repo's own GitHub Pages deploy (see
  `.github/workflows/deploy.yml`), a thin Next.js shell around the same
  MDX content.

## Canonical URL

`axonwall.com/docs` stays the canonical home of the docs. Every page this
repo renders carries a `<link rel="canonical">` pointing at the
corresponding `axonwall.com/docs` path (see `src/lib/canonical.ts`). There
is no hard redirect from docs.axonwall.com; that is a separate decision.

## Layout

- `src/content/docs/` — the guides (`.mdx` files, one per guide)
- `nav.yaml` — the sidebar manifest: planned section order, slugs, anchors,
  badges. Entries with `status: planned` have no MDX file yet.
- `src/components/` — the MDX components (`Callout`, `CodeBlock`). These
  are minimal placeholders for the shared component story; the site owns
  the full versions, and the two shells are expected to converge on one
  shared set as guides migrate.
- `src/app/` — the Next.js App Router shell (static export to `out/`)
- `public/CNAME` — `docs.axonwall.com`

## Adding a guide

1. Add an `.mdx` file under `src/content/docs/<slug>.mdx`.
2. Add its entry to `nav.yaml` (section, title, slug, anchors, badge).
3. Add a route under `src/app/<slug>/page.tsx` that renders it and sets
   its canonical URL with `canonicalDocsUrl('/<slug>')`.

## Local development

```bash
pnpm install --frozen-lockfile
pnpm dev    # http://localhost:3002
pnpm build  # static export to out/
```

Stack: Next.js 15.2.1 (App Router), React 19, Tailwind 4, pnpm 10,
Node 22 — matching axonwall.com.

## What comes later

- **PR 2 — content migration:** the four monorepo Markdown guides
  (high-availability, deployment-architectures, proxmox-mini-edge,
  vault-operator-guide) move here first, then the site's TSX guides are
  converted to MDX in batches.
- **Later PR — offline docs bundle:** this repo's CI publishes the
  `axonwall-docs-<version>.tar.gz` bundle the appliance's docs-portal
  plugin downloads; the signing story for that tarball is still open
  (the monorepo release flow signs it today).
- **DNS:** the `docs.axonwall.com` CNAME record
  (`docs.axonwall.com → axonwall.github.io`) is a manual step in the real
  DNS console; the Pages deploy will 404 until it exists.

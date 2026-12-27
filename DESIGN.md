# Axonwall Docs Design System (`docs.axonwall.com`)

Inherits the dark-slate, emerald, and cyan token system from [`../DESIGN.md`](../DESIGN.md). This document defines the **Read-register** used across Axonwall documentation pages.

## Header & Shell (`src/components/DocsShell.tsx`)

- **Top bar:** Sticky `h-14` header (`bg-[#080c14]/95 backdrop-blur border-b border-zinc-800/90`).
- **Brand slot:** Accepts a `brandLink` ReactNode prop so `scripts/build-bundle.sh` can embed the docs shell inside `axonwall.com/docs` without hardcoding the brand link. Standalone default renders `Axonwall` + emerald `Docs` pill badge.
- **Back link:** Bordered dark button linking to `https://axonwall.com` with emerald hover state (`hover:border-emerald-500/40 hover:text-emerald-300`).
- **Skip link:** Hidden until focused; `Skip to content` (`focus:bg-zinc-900 focus:text-emerald-300`).
- **Desktop sidebar:** Sticky `w-72` column (`border-r border-zinc-800/80`).
- **Mobile drawer (`#a2-docs-drawer`):** Full-height `role="dialog" aria-modal="true"` panel (`bg-[#080c14] border-r border-zinc-800`) with `Tab` / `Shift+Tab` focus trap, `Escape` close, and focus restoration to the triggering control. Closes automatically on link click.

## Read-Register Prose (`src/app/globals.css`)

- **Measure:** `max-width: 72ch` on both `.mdx-content` and the `<main>` inner container.
- **Line height:** `1.72`.
- **Hierarchy:**
  - `h1` (`1.95rem`, `700`): `#f8fafc`.
  - `h2` (`1.45rem`, `600`): `#f1f5f9` with `1px solid #1e293b` bottom border.
  - `h3` (`1.15rem`, `600`): `#e2e8f0`.
  - Body paragraphs and lists: `#cbd5e1`.
  - Links: `#34d399` underlined (`text-underline-offset: 3px`), `#6ee7b7` on hover.
- **Code & tables:**
  - Inline `code`: `#67e8f9` on `#0e1526`, `border: 1px solid #1e293b`, `border-radius: 0.375rem`.
  - Fenced `pre`: `#0e1526`, `border: 1px solid #1e293b`, `border-radius: 0.5rem`; inner `code` uses `#e2e8f0`.
  - Tables: `1px solid #1e293b` cell borders; `th` uses `#0e1526` background with `#f8fafc` text.
- **Focus & selection:** `:focus-visible` outline is `2px solid #06b6d4` (`offset: 2px`); `::selection` is `#a7f3d0` on `#064e3b`.

/**
 * Docs sidebar, driven by nav.yaml (see src/lib/nav.ts).
 *
 * Server component: the manifest is read at build time. Entries with
 * `status: live` link to their guide; `planned` entries render as muted
 * text with no link, so the sidebar never links at a page that does not
 * exist yet in this repo.
 *
 * This is a deliberately simple sidebar (no search, no active-state
 * highlighting, hidden below the md breakpoint): the full interactive
 * sidebar lives on axonwall.com, which reads the same nav.yaml from the
 * docs submodule.
 */
import Link from 'next/link';
import { entryHref, loadNav } from '@/lib/nav';

export function DocsSidebar() {
  const nav = loadNav();
  return (
    <nav aria-label="Documentation" className="space-y-6 text-xs">
      {nav.sections.map((section) => (
        <div key={section.title} className="space-y-1.5">
          <div className="px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
            {section.title}
          </div>
          <ul className="ml-2 space-y-0.5 border-l border-zinc-800 pl-2">
            {section.entries.map((entry) => (
              <li key={`${entry.slug}#${entry.anchor ?? ''}:${entry.title}`}>
                {entry.status === 'live' ? (
                  <Link
                    href={entryHref(entry)}
                    className="flex items-center justify-between rounded-md px-2.5 py-1.5 text-zinc-400 transition hover:bg-zinc-900 hover:text-zinc-100"
                  >
                    <span className="truncate">{entry.title}</span>
                    {entry.badge && (
                      <span className="ml-2 shrink-0 rounded bg-emerald-500/20 px-1 py-0.5 font-mono text-[10px] text-emerald-300">
                        {entry.badge}
                      </span>
                    )}
                  </Link>
                ) : (
                  <span
                    className="flex items-center justify-between rounded-md px-2.5 py-1.5 text-zinc-600"
                    title="Guide not migrated yet"
                  >
                    <span className="truncate">{entry.title}</span>
                    {entry.badge && (
                      <span className="ml-2 shrink-0 rounded bg-zinc-800 px-1 py-0.5 font-mono text-[10px] text-zinc-500">
                        {entry.badge}
                      </span>
                    )}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
      <div className="border-t border-zinc-800 px-2 pt-3 text-[11px] text-zinc-500">
        <p>
          Canonical docs live at{' '}
          <a
            href="https://axonwall.com/docs"
            className="text-sky-400 underline underline-offset-2 hover:text-sky-300"
          >
            axonwall.com/docs
          </a>
          .
        </p>
      </div>
    </nav>
  );
}

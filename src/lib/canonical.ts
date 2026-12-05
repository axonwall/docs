/**
 * Canonical docs URLs.
 *
 * Decision (Dec 5, 2026): axonwall.com/docs stays the canonical home of the
 * docs. This repo deploys to docs.axonwall.com, but every page it renders
 * carries a canonical link tag pointing at the corresponding
 * axonwall.com/docs path. No hard redirect — that is a separate decision.
 */
export function canonicalDocsUrl(path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `https://axonwall.com/docs${clean === '/' ? '' : clean}`;
}

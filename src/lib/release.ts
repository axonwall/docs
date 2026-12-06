/**
 * Release version snapshot for the docs shell.
 *
 * The MDX guides interpolate {RELEASE_TAG} / {RELEASE_VERSION} (e.g. in
 * download URLs and CodeBlock snippets). axonwall.com owns the live
 * value in src/data/releases.json, driven by the release tagger; this
 * repo keeps a snapshot here so the docs build does not depend on the
 * site repo.
 *
 * Bump these two constants when axonwall cuts a release. Current
 * snapshot: v0.17.3 (2026-12-06, axonwall.com main at the time of the
 * docs migration, PR #5).
 */
export const RELEASE_VERSION = '0.17.3';
export const RELEASE_TAG = `v${RELEASE_VERSION}`;

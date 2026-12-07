#!/usr/bin/env bash
set -euo pipefail

# Build the standalone, on-demand Offline Documentation Portal tarball
# (axonwall-docs-<version>.tar.gz + axonwall-docs-latest.tar.gz + .sha256)
# from this repo's own MDX content (axonwall/docs) in a clean temporary
# directory, without ever modifying the working tree.
#
# The bundle is the docs portal as served by the appliance console under
# /api/docs-bundle/: the docs app's routes are re-rooted under /docs/ in
# the temporary copy (so the static export lands at out/docs/... and the
# daemon's required docs/index.html entrypoint exists), internal links
# are rewritten to the bundle base path, and the export is packaged with
# a manifest.json.
#
# Usage: scripts/build-bundle.sh [--version <version>] [--output-dir <dir>]
#   --version defaults to the short git HEAD SHA (the docs content
#   version). The monorepo stamps the release filename with its own
#   version when it consumes this bundle; the manifest's version
#   identifies the docs content, not the appliance release.

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "${SCRIPT_DIR}/.." && pwd)"

VERSION=""
OUT_DIR="${REPO_ROOT}/bundle-output"

while [[ $# -gt 0 ]]; do
  case "$1" in
    --version)
      VERSION="${2:-}"
      shift 2
      ;;
    --output-dir)
      OUT_DIR="${2:-}"
      shift 2
      ;;
    -h|--help)
      cat <<'EOF'
Usage: scripts/build-bundle.sh [--version <version>] [--output-dir <dir>]

Builds the offline Axonwall documentation bundle tarball (served by the
console under /api/docs-bundle/) into bundle-output/ (or --output-dir).
EOF
      exit 0
      ;;
    *)
      echo "Unknown option: $1" >&2
      exit 1
      ;;
  esac
done

if [[ -z "${VERSION}" ]]; then
  VERSION="$(git -C "${REPO_ROOT}" rev-parse --short HEAD 2>/dev/null || echo "0.0.0")"
fi
VERSION="${VERSION#v}"

if [[ ! -d "${REPO_ROOT}/node_modules" ]]; then
  echo "[docs-bundle] Installing dependencies..."
  (cd "${REPO_ROOT}" && pnpm install --frozen-lockfile)
fi

WORK="$(mktemp -d)"
trap 'rm -rf "${WORK}"' EXIT

# Copy the app source (excluding the Pages CNAME — it is not part of the
# bundle; the deployment-guide PNGs under public/docs are copied).
cp -a "${REPO_ROOT}/package.json" "${REPO_ROOT}/postcss.config.mjs" "${REPO_ROOT}/tsconfig.json" "${REPO_ROOT}/mdx-components.tsx" "${REPO_ROOT}/nav.yaml" "${WORK}/"
cp -a "${REPO_ROOT}/src" "${WORK}/src"
mkdir -p "${WORK}/public"
if [[ -d "${REPO_ROOT}/public/docs" ]]; then
  cp -a "${REPO_ROOT}/public/docs" "${WORK}/public/docs"
fi
ln -s "${REPO_ROOT}/node_modules" "${WORK}/node_modules"

# Re-root the routes under /docs/ so the static export lands at out/docs/...
# (the daemon requires docs/index.html as the bundle entrypoint). The
# page files import MDX via the @/ alias, so moving them does not break
# imports; the root layout.tsx stays in place and still wraps all routes.
mkdir -p "${WORK}/src/app/docs"
mapfile -t PAGES < <(cd "${WORK}/src/app" && find . -name 'page.tsx' -not -path './docs/*' -print)
for f in "${PAGES[@]}"; do
  rel="${f#./}"
  mkdir -p "${WORK}/src/app/docs/$(dirname "$rel")"
  mv "${WORK}/src/app/$rel" "${WORK}/src/app/docs/$rel"
done

# Rewrite links for the bundle base path (/api/docs-bundle) and the /docs/
# root. next/link sidebar links get the basePath prefix automatically;
# plain <a>/<img> tags do not, so they are rewritten here.
cat > "${WORK}/patch-bundle.mjs" <<'PATCH_EOF'
import fs from "node:fs";
import path from "node:path";

const work = process.env.DOCS_WORK;
const BASE = "/api/docs-bundle";

// Sidebar hrefs: entryHref returns /<slug> (or / for home) on the docs
// site; under the bundle the routes live at /docs/<slug>.
const navPath = path.join(work, "src/lib/nav.ts");
let nav = fs.readFileSync(navPath, "utf8");
const navFrom = "const base = entry.slug === '' ? '/' : `/${entry.slug}`;";
const navTo = "const base = entry.slug === '' ? '/docs' : `/docs/${entry.slug}`;";
if (!nav.includes(navFrom)) {
  throw new Error("bundle patch: entryHref line not found in src/lib/nav.ts");
}
nav = nav.replace(navFrom, navTo);
fs.writeFileSync(navPath, nav);

// Brand link in the root layout is a plain <a> (no basePath prefixing);
// point it at the bundle docs index.
const layoutPath = path.join(work, "src/app/layout.tsx");
let layout = fs.readFileSync(layoutPath, "utf8");
if (!layout.includes('<a href="/"')) {
  throw new Error("bundle patch: brand link not found in src/app/layout.tsx");
}
layout = layout.replace('<a href="/"', `<a href="${BASE}/docs/"`);
fs.writeFileSync(layoutPath, layout);

// MDX content links/images are written for the site (/docs/<slug>).
// Plain <a>/<img> tags get no basePath prefixing, so rewrite them to the
// bundle base path.
const contentDir = path.join(work, "src/content/docs");
for (const name of fs.readdirSync(contentDir)) {
  if (!name.endsWith(".mdx")) continue;
  const p = path.join(contentDir, name);
  let s = fs.readFileSync(p, "utf8");
  s = s.split("](/docs/").join(`](${BASE}/docs/`);
  s = s.split('href="/docs/').join(`href="${BASE}/docs/`);
  s = s.split('src="/docs/').join(`src="${BASE}/docs/`);
  // Console deep-links (/system, /vpn, /security, /k3s) resolve against
  // the console origin; open them in a new tab so the docs iframe is not
  // navigated away to a full console page (as the old bundle did for
  // /k3s). Their link text is the plain path, so the HTML rewrite loses
  // no formatting.
  s = s.replace(
    /\[([^\]]+)\]\((\/(?:system|vpn|security|k3s)\/[^)\s]*)\)/g,
    '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>',
  );
  // The live demo sandbox is a site feature, not a console page; point it
  // at axonwall.com (it would 404 on the appliance).
  s = s.split("](/demo)").join("](https://axonwall.com/demo)");
  fs.writeFileSync(p, s);
}
PATCH_EOF
DOCS_WORK="${WORK}" node "${WORK}/patch-bundle.mjs"

# Bundle Next config: static export under the console's /api/docs-bundle
# mount (same export/trailingSlash/images/pageExtensions as the docs site).
cat > "${WORK}/next.config.mjs" <<'EOF'
import createMDX from '@next/mdx';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/api/docs-bundle',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  pageExtensions: ['js', 'jsx', 'md', 'mdx', 'ts', 'tsx'],
};

const withMDX = createMDX({});

export default withMDX(nextConfig);
EOF

echo "[docs-bundle] Exporting static offline documentation bundle (v${VERSION})..."
(
  cd "${WORK}"
  NEXT_TELEMETRY_DISABLED=1 ./node_modules/.bin/next build >/dev/null
)

if [[ ! -f "${WORK}/out/docs/index.html" ]]; then
  echo "ERROR: Expected ${WORK}/out/docs/index.html after static export, but it was not produced." >&2
  exit 1
fi

GUIDE_COUNT="$(find "${WORK}/out/docs" -type f -name 'index.html' | wc -l | tr -d ' ')"

mkdir -p "${WORK}/payload"
cp -rL "${WORK}/out/docs" "${WORK}/payload/docs"
cp -rL "${WORK}/out/_next" "${WORK}/payload/_next"

BUILT_AT="$(date -u +%Y-%m-%dT%H:%M:%SZ)"
cat > "${WORK}/payload/manifest.json" <<EOF
{
  "id": "docs-portal",
  "version": "${VERSION}",
  "basePath": "/api/docs-bundle",
  "builtAt": "${BUILT_AT}",
  "guides": ${GUIDE_COUNT}
}
EOF

find "${WORK}/payload" -type d -exec chmod 0755 {} +
find "${WORK}/payload" -type f -exec chmod 0644 {} +

mkdir -p "${OUT_DIR}"
TAR_NAME="axonwall-docs-${VERSION}.tar.gz"
LATEST_NAME="axonwall-docs-latest.tar.gz"

rm -f \
  "${OUT_DIR}/${TAR_NAME}" "${OUT_DIR}/${TAR_NAME}.sha256" "${OUT_DIR}/${TAR_NAME}.sha256.sig" \
  "${OUT_DIR}/${LATEST_NAME}" "${OUT_DIR}/${LATEST_NAME}.sha256" "${OUT_DIR}/${LATEST_NAME}.sha256.sig"

if tar --sort=name --help >/dev/null 2>&1; then
  (cd "${WORK}/payload" && tar --sort=name --owner=0 --group=0 --numeric-owner -czf "${OUT_DIR}/${TAR_NAME}" *)
else
  (cd "${WORK}/payload" && tar -czf "${OUT_DIR}/${TAR_NAME}" *)
fi
cp "${OUT_DIR}/${TAR_NAME}" "${OUT_DIR}/${LATEST_NAME}"
chmod 0644 "${OUT_DIR}/${TAR_NAME}" "${OUT_DIR}/${LATEST_NAME}"

(
  cd "${OUT_DIR}"
  sha256sum "${TAR_NAME}" > "${TAR_NAME}.sha256"
  sha256sum "${LATEST_NAME}" > "${LATEST_NAME}.sha256"
  chmod 0644 "${TAR_NAME}.sha256" "${LATEST_NAME}.sha256"
)

BYTES="$(wc -c < "${OUT_DIR}/${TAR_NAME}" | tr -d ' ')"
SHA="$(awk '{print $1}' "${OUT_DIR}/${TAR_NAME}.sha256")"
echo "[docs-bundle] Built ${OUT_DIR}/${TAR_NAME} (${BYTES} bytes, ${GUIDE_COUNT} guides, sha256=${SHA})"

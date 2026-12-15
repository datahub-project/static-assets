#!/usr/bin/env bash
#
# Put the per-version builds side by side into docs-archive/build/, the layout
# package-prebuilt.sh expects, and add the files at the site root that no
# single version owns:
#
#   build/docs/<version>/      each version's own site (build-version.sh output)
#   build/index.html           static redirect to the newest version's landing page
#   build/404.html             the newest version's 404 page
#   build/img, build/imgs, ... static/ (raw /img and /imgs references in content)
#   build/sitemap.xml          sitemap index of the per-version sitemaps
#   build/archive-versions.json  {"latest": ..., "versions": [...]}
#   build/archive-versions.js    the same list for the version dropdown
#
#   scripts/deploy/assemble.sh [versions-dir]
#
# versions-dir (default docs-archive/build-versions/) holds one directory per
# version, named after it. Versions are taken in versions.json order (newest
# first). A version missing from versions-dir is an error, unless
# ALLOW_MISSING=1 (pull-request checks that build only some versions).
#
set -euo pipefail

ARCHIVE_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
VERSIONS_DIR="${1:-$ARCHIVE_DIR/build-versions}"
VERSIONS_DIR="$(cd "$VERSIONS_DIR" && pwd)"
BUILD_DIR="$ARCHIVE_DIR/build"
SITE_URL="${SITE_URL:-https://archive.docs.datahub.com}"

echo ">> Assembling $VERSIONS_DIR -> $BUILD_DIR"
rm -rf "$BUILD_DIR"
mkdir -p "$BUILD_DIR/docs"

present=()
missing=()
for v in $(node -e 'console.log(require(process.argv[1]).join("\n"))' "$ARCHIVE_DIR/versions.json"); do
  if [ -f "$VERSIONS_DIR/$v/404.html" ]; then
    present+=("$v")
  else
    missing+=("$v")
  fi
done

if [ ${#missing[@]} -gt 0 ]; then
  if [ "${ALLOW_MISSING:-0}" != "1" ]; then
    echo "ERROR: no build for: ${missing[*]} (in $VERSIONS_DIR)" >&2
    exit 1
  fi
  echo "WARNING: assembling without: ${missing[*]}" >&2
fi
if [ ${#present[@]} -eq 0 ]; then
  echo "ERROR: no version builds found in $VERSIONS_DIR" >&2
  exit 1
fi

for v in "${present[@]}"; do
  # Hard links when on the same filesystem (nothing edits these files in
  # place), so the assembled tree costs no extra disk.
  if ! cp -al "$VERSIONS_DIR/$v/." "$BUILD_DIR/docs/$v" 2>/dev/null; then
    rm -rf "$BUILD_DIR/docs/$v"
    cp -R "$VERSIONS_DIR/$v/." "$BUILD_DIR/docs/$v"
  fi
done

# Root static files, as the all-versions build served them from static/.
cp -R "$ARCHIVE_DIR/static/." "$BUILD_DIR/"

node - "$BUILD_DIR" "$SITE_URL" "${present[@]}" <<'NODE'
const fs = require('fs');
const path = require('path');
const [buildDir, siteUrl, ...versions] = process.argv.slice(2);
const latest = versions[0];
const docs = path.join(buildDir, 'docs');

// landing page of a version, as package-prebuilt.sh picks it
const landing = (v) => {
  if (fs.existsSync(path.join(docs, v, 'index.html'))) return `/docs/${v}/`;
  const page = ['features', 'introduction'].find((p) =>
    fs.existsSync(path.join(docs, v, p, 'index.html')),
  );
  return page ? `/docs/${v}/${page}` : `/docs/${v}/`;
};
const home = landing(latest);

fs.writeFileSync(
  path.join(buildDir, 'index.html'),
  `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>DataHub Docs Archive</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="${siteUrl}${home}">
<meta http-equiv="refresh" content="0; url=${home}">
<script>window.location.replace(${JSON.stringify(home)} + window.location.search + window.location.hash);</script>
</head>
<body>
<p>The DataHub docs archive has moved to <a href="${home}">${home}</a>.</p>
</body>
</html>
`,
);

// The newest version's 404 page: its assets live under /docs/<latest>/, which
// is there for the whole archive.
fs.copyFileSync(path.join(docs, latest, '404.html'), path.join(buildDir, '404.html'));

fs.writeFileSync(
  path.join(buildDir, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${versions.map((v) => `<sitemap><loc>${siteUrl}/docs/${v}/sitemap.xml</loc></sitemap>`).join('\n')}
</sitemapindex>
`,
);

fs.writeFileSync(
  path.join(buildDir, 'archive-versions.json'),
  `${JSON.stringify({ latest, versions }, null, 2)}\n`,
);
// Loaded as a blocking <head> script by every version (docusaurus.version.config.js)
fs.writeFileSync(
  path.join(buildDir, 'archive-versions.js'),
  `window.__DH_ARCHIVE_VERSIONS__=${JSON.stringify(versions)};\n`,
);

console.log(`>> ${versions.length} versions, newest ${latest}; "/" -> ${home}`);
NODE

echo ">> Assembled $(find "$BUILD_DIR" -type f | wc -l) files, $(du -sh "$BUILD_DIR" | cut -f1) -> $BUILD_DIR"

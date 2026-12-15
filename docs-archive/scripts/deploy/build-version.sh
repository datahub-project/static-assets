#!/usr/bin/env bash
#
# Build one archive version as its own Docusaurus site, served at /docs/<version>/.
#
#   scripts/deploy/build-version.sh 1.8.0 [out-dir]
#
# Output defaults to docs-archive/build-versions/<version>/ (git-ignored). Run
# scripts/deploy/assemble.sh next to put the versions side by side.
#
# One version needs ~2 GB of heap (~5 GB peak RSS) and ~6 min on 4 cores,
# instead of the 24 GB+ the all-versions build in build-archive.sh needs.
#
set -euo pipefail

ARCHIVE_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
VERSION="${1:-}"
if [ -z "$VERSION" ]; then
  echo "usage: $0 <version> [out-dir]" >&2
  exit 2
fi
OUT_DIR="${2:-$ARCHIVE_DIR/build-versions/$VERSION}"
case "$OUT_DIR" in /*) ;; *) OUT_DIR="$PWD/$OUT_DIR" ;; esac

cd "$ARCHIVE_DIR"

if ! node -e 'process.exit(require("./versions.json").includes(process.argv[1]) ? 0 : 1)' "$VERSION"; then
  echo "ERROR: $VERSION is not in versions.json" >&2
  exit 1
fi

# 6 GB is plenty for one version; callers may set their own NODE_OPTIONS.
export NODE_OPTIONS="${NODE_OPTIONS:---max-old-space-size=6144}"
export ARCHIVE_VERSION="$VERSION"

# A stale webpack cache from another version (or config) once caused a false
# out-of-memory failure, so every build starts clean.
rm -rf node_modules/.cache .docusaurus "$OUT_DIR"

echo ">> Building $VERSION -> $OUT_DIR"
start=$(date +%s)
npx docusaurus build --config docusaurus.version.config.js --out-dir "$OUT_DIR"

if [ ! -f "$OUT_DIR/404.html" ] || [ ! -f "$OUT_DIR/sitemap.xml" ]; then
  echo "ERROR: build of $VERSION has no 404.html or sitemap.xml" >&2
  exit 1
fi
pages=$(find "$OUT_DIR" -name index.html -not -path "$OUT_DIR/assets/*" | wc -l)
echo ">> Built $VERSION: $pages pages, $(du -sh "$OUT_DIR" | cut -f1), $(( $(date +%s) - start ))s"

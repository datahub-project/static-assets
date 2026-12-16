# Docs archive — build and deploy

archive.docs.datahub.com serves every version in `versions.json`. Each version
is built as **its own Docusaurus site** at `/docs/<version>/`; the builds are
put side by side, the root files are added, and the result is uploaded to
Vercel as a prebuilt output (Vercel does not build anything).

One build with every version stopped scaling: it needed a 24 GB heap and about
an hour at 18 versions, and fails at 19 (`RangeError: Invalid string length`
in webpack). A single version needs ~2 GB of heap (~5 GB peak RSS) and ~6 min
on 4 cores, and versions build in parallel.

## Scripts

| Script | What it does |
| --- | --- |
| `build-version.sh <version> [out-dir]` | Builds one version with `docusaurus.version.config.js` (baseUrl `/docs/<version>/`) into `build-versions/<version>/`. Clears `node_modules/.cache` and `.docusaurus` first. |
| `assemble.sh [versions-dir]` | Puts the version builds side by side in `build/docs/<version>/` and writes the root files (below). |
| `package-prebuilt.sh` | Wraps `build/` into Vercel's Build Output API layout at `.vercel/output/`, with the redirects (below). |
| `check-links.js [output-dir]` | Resolves every internal link of `.vercel/output` like Vercel serves it; fails on broken links not listed in `known-broken-links.txt` (versions normalized to `/docs/<v>/...`). |
| `check-parity.js [output-dir] [--sitemap ...] [--file-list ...]` | Checks every page of a reference sitemap (default: the live one) is still served, plus the version-root redirects and root files. |
| `plan-versions.js` | CI: fingerprints each version's inputs and lists the versions without a stored build. |
| `build-archive.sh` | The old all-versions build (24 GB heap). Kept for reference; no longer used to deploy. |

### Root files (`assemble.sh`)

No single version owns the site root, so `assemble.sh` writes:

- `/index.html` — static redirect to the newest version's landing page
- `/404.html` — the newest version's 404 page
- `/img`, `/imgs`, ... — `static/`, for raw `/img/...` references in the content
- `/sitemap.xml` — a sitemap index of `/docs/<version>/sitemap.xml`
- `/archive-versions.json` — `{"latest": ..., "versions": [...]}`
- `/archive-versions.js` — the same list for the version dropdown (below)

### Search engines (`package-prebuilt.sh`)

Every response gets `X-Robots-Tag: noindex`, so the archive stays out of search
results and docs.datahub.com stays the canonical site. There is deliberately no
`robots.txt` block: crawlers have to fetch a page to see its noindex.

### Redirects (`package-prebuilt.sh`)

- `/docs/<version>` → the version's landing page (`features`, else
  `introduction`), 308, for versions without a page at their root.
- `/docs/<version>/docs/<other version>/...` → `/docs/<other version>/...` and
  `/docs/<version>/docs/...` → `/docs/<version>/...`, 308. Root-relative links in
  the content get the version's base URL prefixed (`/docs/quickstart` becomes
  `/docs/1.8.0/docs/quickstart`); these send them to the page meant. Unversioned
  `/docs/...` links were 404s in the all-versions build; they now resolve in the
  version they appear in.
- `/docs/<version>/integrations` (and `.../integrations/`),
  `/docs/<version>/llms.txt` and `/docs/<version>/learn/...` →
  `https://docs.datahub.com/integrations`, `/llms.txt` and `/learn/...` on the
  live site, 308, for every version in `versions.json`. The docs build turns
  absolute links to the live site into root-relative ones, which the archive
  doesn't have.

### Version dropdown

`src/theme/NavbarItem/DocsVersionDropdownNavbarItem.js` (used only by the
per-version config) lists every version and switches to the same page in the
other version when it exists there, else to that version's landing page.

An old version is not rebuilt when a new one is added, so its HTML only knows
the versions that existed when it was built. Every version loads
`/archive-versions.js` (written by `assemble.sh`) as a blocking `<head>` script;
after hydration, before the first paint, the dropdown swaps to that list. The
server-rendered HTML and the first client render use the same build-time list,
so hydration always matches; the swap only changes the items of the closed
menu, so nothing visible moves.

## Local build

```bash
cd docs-archive
npm ci

# one version (or a few, to check a change)
scripts/deploy/build-version.sh 1.8.0

# all versions: two at a time needs ~10 GB RAM; each build needs its own
# checkout (they share node_modules/.cache and .docusaurus), so on one
# checkout build them one after another
for v in $(node -e 'console.log(require("./versions.json").join(" "))'); do
  scripts/deploy/build-version.sh "$v"
done

scripts/deploy/assemble.sh          # build-versions/ -> build/
scripts/deploy/package-prebuilt.sh  # build/ -> .vercel/output/
node scripts/deploy/check-links.js
node scripts/deploy/check-parity.js

# look at it: npx serve .vercel/output/static (no redirects), or any static
# server that serves directory index.html files
```

`assemble.sh` refuses to run with versions missing from `build-versions/`;
`ALLOW_MISSING=1 scripts/deploy/assemble.sh` assembles whatever is there.

Disk: ~175 MB per version built, about the same again for `.vercel/output/`
(`assemble.sh` hard-links, `package-prebuilt.sh` copies): ~6–7 GB at 18 versions.

## CI (`.github/workflows/docs-archive.yml`)

Runs on pushes to `main` and pull requests that touch `docs-archive/`, and by
hand (`workflow_dispatch`, with **force_all** to rebuild every version).

1. **plan** — `plan-versions.js` fingerprints each version: its
   `versioned_docs/version-<v>/` and sidebar, plus what all versions share
   (`src/`, `static/`, configs, `package-lock.json`, `build-version.sh`). A
   version is built when the release (below) has no
   `docs-archive-<version>-<fingerprint>.tgz`: a new version, changed content,
   a shared change (rebuilds all), or never stored. `versions.json` is not part
   of the fingerprint, so adding a version builds only that version.
2. **build** — a matrix job per version (`fail-fast: false`, `max-parallel: 6`,
   `ubuntu-24.04`), each uploads its tgz as a workflow artifact.
3. **store** (main pushes only) — uploads the new tgz files to the
   `docs-archive-builds` release, which it creates on its first run, and
   removes older builds of the same versions. The only job with
   `contents: write`.
4. **assemble** — takes this run's builds plus the stored builds of the other
   versions, runs `assemble.sh`, `package-prebuilt.sh`, `check-links.js` and
   `check-parity.js`, and uploads `.vercel/output` as the
   `docs-archive-prebuilt` artifact (3 days). On pull requests, a version with
   no stored build yet is left out with a warning; on main every version must
   be there.
5. **deploy** (main pushes only) — `vercel deploy --prebuilt --prod
   --archive=tgz` into the archive's Vercel project. Skipped,
   with a notice, when `VERCEL_TOKEN`, `VERCEL_ORG_ID` or `VERCEL_PROJECT_ID`
   is not set.

Pull requests use `pull_request` (not `pull_request_target`): read-only token,
no secrets, no release writes, no deploy. Their builds stay workflow artifacts.

### Link check baseline

`known-broken-links.txt` lists the internal links that are broken in the
content itself (e.g. links to source files or case-mismatched paths), one link
target per line. The check fails only on broken links not in that list.

Links are resolved through the redirects of `config.json` first, like Vercel
serves them. A redirect to an external URL (`http://` or `https://`, such as
the ones to the live docs site) counts as resolved; the external page itself is
not checked.

Targets are listed with their version replaced by `<v>`:
`/docs/<v>/integrations` stands for `/docs/1.8.0/integrations`,
`/docs/1.9.0/integrations` and so on, so one entry covers the same broken
link in every version, including versions added later. Only the versions in
`versions.json` (and the version directories of the output) are replaced, and
only right after `/docs/`; other targets, such as `/imgs/...` or `/llms.txt`,
are listed as they are.

Regenerate it from a full local build (every version in `versions.json`), or
from the `docs-archive-prebuilt` artifact of a main run unpacked in an empty
directory:

```bash
node scripts/deploy/check-links.js [output-dir] --write-baseline
```

`--write-baseline` refuses to run when versions are missing from the output,
since their entries would be dropped. Entries that no longer match a broken
link are listed by the check (only when every version was checked) so they
can be pruned this way. Don't edit the file by hand.

## Adding a version

1. Add `versioned_docs/version-X.Y.Z/` and
   `versioned_sidebars/version-X.Y.Z-sidebars.json`.
2. Add `X.Y.Z` at the top of `versions.json` (newest first), and to the
   `versions` of `docusaurus.config.js` if you still use the all-versions config.
3. Open a pull request. CI builds only X.Y.Z, assembles it with the stored
   builds of the others and runs the checks. Merging deploys it.

Older versions list X.Y.Z in their dropdown through `/archive-versions.js`;
they are not rebuilt.

## Deploying by hand

CI deploys on every push to `main`. To deploy a local `.vercel/output/`:

```bash
export VERCEL_TOKEN=...            # provide via a secret; never commit it
export VERCEL_ORG_ID=...
export VERCEL_PROJECT_ID=...
npx vercel deploy --prebuilt --prod --archive=tgz --yes --token="$VERCEL_TOKEN"
```

Or download the `docs-archive-prebuilt` artifact of a workflow run, unpack it in
an empty directory (it holds `.vercel/output/`) and run the same command there.
Leave out `--prod` for a preview deployment.

## Vercel project settings

- The archive is its own Vercel project, served at `archive.docs.datahub.com`.
- Git-triggered deploys should be disabled for that project so a push does not
  start a build from source. Deploys run via the CLI with `--prebuilt`.

## Committed vs generated

- **Committed:** documentation source (`versioned_docs/`, configs), these
  scripts and `known-broken-links.txt`.
- **Generated (git-ignored):** `build-versions/`, `build/`, `.docusaurus/`,
  `node_modules/`, `.vercel/`.

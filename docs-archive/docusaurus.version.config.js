// @ts-check
//
// Per-version site config: one archive version built as its own Docusaurus
// site, served at /docs/<VERSION>/. Every version is built on its own (see
// scripts/deploy/build-version.sh) and the builds are put side by side by
// scripts/deploy/assemble.sh.
//
// It reuses docusaurus.single.config.js and only changes what moving the site
// under /docs/<VERSION>/ requires:
//   - baseUrl /docs/<VERSION>/, with the docs at the root of that site
//   - no pages plugin: src/pages/index.js would otherwise land at
//     /docs/<VERSION>/index.html and stop package-prebuilt.sh from adding the
//     version-root 308 redirect (the site root "/" is written by assemble.sh)
//   - footer links that point to this version's own docs
//   - /archive-versions.js loaded in <head>, so the version dropdown lists the
//     versions of the assembled archive, not only those known at build time
//     (see src/theme/NavbarItem/DocsVersionDropdownNavbarItem.js)
//
// Usage:
//   ARCHIVE_VERSION=1.8.0 npx docusaurus build \
//     --config docusaurus.version.config.js --out-dir build-versions/1.8.0
const fs = require('fs');
const path = require('path');

const base = require('./docusaurus.single.config.js');

const VERSION = process.env.ARCHIVE_VERSION;
if (!VERSION) {
  throw new Error('ARCHIVE_VERSION is not set (e.g. ARCHIVE_VERSION=1.8.0)');
}
const VERSION_DOCS = path.join(__dirname, 'versioned_docs', `version-${VERSION}`);
if (!fs.existsSync(VERSION_DOCS)) {
  throw new Error(`no docs for ${VERSION} at ${VERSION_DOCS}`);
}

// Route of a doc inside this version, from its front-matter slug: "/" for the
// version root, "/features" for docs/features.md with `slug: /features`.
// Falls back to the version root, which redirects to the landing page.
function docRoute(relPath) {
  const file = path.join(VERSION_DOCS, relPath);
  if (!fs.existsSync(file)) return '/';
  const front = fs.readFileSync(file, 'utf8').split(/^---$/m)[1] || '';
  const slug = (front.match(/^slug:\s*['"]?([^'"\n]+?)['"]?\s*$/m) || [])[1];
  return slug ? `/${slug.replace(/^\/+/, '')}` : '/';
}

const [[presetName, presetOpts]] = base.presets;

/** @type {import('@docusaurus/types').Config} */
const config = {
  ...base,
  baseUrl: `/docs/${VERSION}/`,
  // Written by scripts/deploy/assemble.sh at the site root. A plain blocking
  // script, so the list is there before React hydrates the navbar.
  scripts: [{ src: '/archive-versions.js' }],
  presets: [
    [
      presetName,
      {
        ...presetOpts,
        // the site root "/" is not part of any one version
        pages: false,
        docs: {
          ...presetOpts.docs,
          // the site itself lives at /docs/<VERSION>/, so docs sit at its root
          routeBasePath: '/',
          versions: {
            [VERSION]: { label: VERSION, banner: 'none', path: '' },
          },
        },
      },
    ],
  ],
  themeConfig: {
    ...base.themeConfig,
    footer: {
      ...base.themeConfig.footer,
      links: base.themeConfig.footer.links.map((col) =>
        col.title !== 'Docs'
          ? col
          : {
              ...col,
              // `to` gets the baseUrl prepended, so these are site-relative
              items: [
                { label: 'Introduction', to: docRoute('docs/features.md') },
                { label: 'Quickstart', to: docRoute('docs/quickstart.md') },
              ],
            },
      ),
    },
  },
};

module.exports = config;

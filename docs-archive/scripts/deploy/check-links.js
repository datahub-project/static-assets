#!/usr/bin/env node
//
// Check the internal links of the packaged archive (.vercel/output from
// package-prebuilt.sh) the way Vercel serves it: the redirects in config.json
// first, then the files under static/. A redirect to an external URL
// (http:// or https://, e.g. to the live docs site) counts as resolved; the
// external target itself is not fetched.
//
//   node scripts/deploy/check-links.js [output-dir] [--baseline file] [--write-baseline]
//
// Every href/src on every page that starts with "/" is resolved. Links the
// version dropdown writes (data-archive-version) are skipped: they point at
// the same page in other versions, which need not exist (the dropdown falls
// back to the version root on click).
//
// Many links in the archive's content were already broken in the all-versions
// build (Docusaurus counted 1,604 in 1.8.0 alone). They are listed in the
// baseline file, one target per line, so only new broken links fail the check.
// Targets are compared with their version normalized: /docs/1.8.0/integrations
// is listed as /docs/<v>/integrations, which covers that target in every
// version. Only the versions of versions.json (and the version directories of
// the output) are replaced; other targets (/img/..., /llms.txt) stay as they
// are. --write-baseline rewrites the file from the current output; it refuses
// to when versions of versions.json are missing from the output, as their
// entries would be dropped. Baseline entries that no longer match any broken
// link are reported, so the file can be pruned.
//
'use strict';
const fs = require('fs');
const path = require('path');

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const opt = (name, dflt) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : dflt;
};
const archiveDir = path.resolve(__dirname, '../..');
const outputDir = path.resolve(args[0] && !args[0].startsWith('--') ? args[0] : path.join(archiveDir, '.vercel/output'));
const baselineFile = path.resolve(opt('--baseline', path.join(__dirname, 'known-broken-links.txt')));
const staticDir = path.join(outputDir, 'static');

const config = JSON.parse(fs.readFileSync(path.join(outputDir, 'config.json'), 'utf8'));
const redirects = [];
for (const r of config.routes) {
  if (r.handle) break;
  if (r.status >= 300 && r.status < 400) redirects.push({ re: new RegExp(r.src), location: r.headers.Location });
}

function isFile(p) {
  try {
    return fs.statSync(p).isFile();
  } catch {
    return false;
  }
}

// Same lookup as a static Vercel deployment: the file, or the directory's
// index.html, or <path>.html.
function existsOnDisk(urlPath) {
  let p;
  try {
    p = decodeURIComponent(urlPath);
  } catch {
    p = urlPath;
  }
  const f = path.join(staticDir, p);
  if (!f.startsWith(staticDir)) return false;
  return isFile(f) || isFile(path.join(f, 'index.html')) || isFile(`${f}.html`);
}

const EXTERNAL = /^https?:\/\//i;
const cache = new Map();
function resolves(urlPath, hops = 0) {
  if (cache.has(urlPath)) return cache.get(urlPath);
  let ok = false;
  const r = redirects.find((x) => x.re.test(urlPath));
  if (r && hops < 5) {
    const m = urlPath.match(r.re);
    const loc = r.location.replace(/\$(\d)/g, (_, i) => m[+i] || '');
    // A redirect off the archive (e.g. to https://docs.datahub.com/...) counts
    // as resolved: the target is not checked.
    ok = EXTERNAL.test(loc) || resolves(loc, hops + 1);
  } else if (!r) {
    ok = existsOnDisk(urlPath);
  }
  cache.set(urlPath, ok);
  return ok;
}

function* htmlFiles(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name !== 'assets') yield* htmlFiles(p);
    } else if (e.name.endsWith('.html')) {
      yield p;
    }
  }
}

const TAG = /<(a|img|link|script|source)\b[^>]*>/gi;
const ATTR = /\s(href|src)="([^"]*)"/gi;

const docsDir = path.join(staticDir, 'docs');
const versionsChecked = fs.readdirSync(docsDir).filter((v) => fs.statSync(path.join(docsDir, v)).isDirectory());
const versions = JSON.parse(fs.readFileSync(path.join(archiveDir, 'versions.json'), 'utf8'));
const versionsMissing = versions.filter((v) => !versionsChecked.includes(v));

// /docs/<version>/... -> /docs/<v>/..., for known versions only, so a path
// segment that merely looks like a version is left alone.
const PLACEHOLDER = '<v>';
const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const VERSION_PREFIX = new RegExp(
  `^/docs/(?:${[...new Set([...versions, ...versionsChecked])].map(escape).join('|')})(?=/|$)`,
);
const normalize = (target) => target.replace(VERSION_PREFIX, `/docs/${PLACEHOLDER}`);

const broken = new Map(); // normalized target -> first page linking to it
let pages = 0;
let links = 0;
for (const version of versionsChecked) {
  for (const file of htmlFiles(path.join(docsDir, version))) {
    pages++;
    const html = fs.readFileSync(file, 'utf8');
    for (const [tag] of html.matchAll(TAG)) {
      if (tag.includes('data-archive-version=')) continue;
      for (const [, , raw] of tag.matchAll(ATTR)) {
        if (!raw.startsWith('/') || raw.startsWith('//')) continue;
        const target = raw.replace(/&amp;/g, '&').split(/[?#]/)[0];
        if (!target) continue;
        links++;
        if (!resolves(target)) {
          const key = normalize(target);
          if (!broken.has(key)) broken.set(key, path.relative(staticDir, file));
        }
      }
    }
  }
}

const keys = [...broken.keys()].sort();
if (flag('--write-baseline')) {
  if (versionsMissing.length) {
    console.error(`!! not writing the baseline: versions missing from ${outputDir}: ${versionsMissing.join(', ')}`);
    process.exit(1);
  }
  fs.writeFileSync(
    baselineFile,
    `# Internal links already broken in the archive content; see scripts/deploy/check-links.js.\n` +
      `# One link target per line; ${PLACEHOLDER} in /docs/${PLACEHOLDER}/... stands for every version.\n` +
      `# Regenerate with: node scripts/deploy/check-links.js --write-baseline\n${keys.join('\n')}\n`,
  );
  console.log(`>> wrote ${keys.length} known broken links to ${baselineFile}`);
  process.exit(0);
}

const known = new Set(
  fs.existsSync(baselineFile)
    ? fs.readFileSync(baselineFile, 'utf8').split('\n').filter((l) => l && !l.startsWith('#'))
    : [],
);
const fresh = keys.filter((k) => !known.has(k));

console.log(`>> checked ${links} internal links on ${pages} pages in ${versionsChecked.length} versions`);
console.log(`>> broken: ${keys.length} distinct targets (${keys.length - fresh.length} known, ${fresh.length} new)`);
// A baseline entry may come from a version that is not in this output (pull
// requests can leave out versions without a stored build): only report stale
// entries when every version was checked.
if (versionsMissing.length) {
  console.log(`>> not checking for stale baseline entries: versions missing: ${versionsMissing.join(', ')}`);
} else {
  const fixed = [...known].filter((k) => !broken.has(k));
  if (fixed.length) {
    console.log(`>> ${fixed.length} known broken links now resolve; prune them with --write-baseline:`);
    for (const k of fixed) console.log(`  ${k}`);
  }
}
if (fresh.length) {
  console.log('\nNew broken links (target, first page linking to it):');
  for (const k of fresh) console.log(`  ${k}   <- ${broken.get(k)}`);
  process.exit(1);
}

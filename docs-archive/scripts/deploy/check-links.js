#!/usr/bin/env node
//
// Check the internal links of the packaged archive (.vercel/output from
// package-prebuilt.sh) the way Vercel serves it: the redirects in config.json
// first, then the files under static/.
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
// baseline file, one "<version> <target>" per line, so only new broken links
// fail the check. --write-baseline rewrites the file from the current output.
// Baseline entries that now resolve are reported, so the file can be pruned.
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

const cache = new Map();
function resolves(urlPath, hops = 0) {
  if (cache.has(urlPath)) return cache.get(urlPath);
  let ok = false;
  const r = redirects.find((x) => x.re.test(urlPath));
  if (r && hops < 5) {
    const m = urlPath.match(r.re);
    const loc = r.location.replace(/\$(\d)/g, (_, i) => m[+i] || '');
    ok = resolves(loc, hops + 1);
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

const broken = new Map(); // "<version> <target>" -> example page
let pages = 0;
let links = 0;
const docsDir = path.join(staticDir, 'docs');
for (const version of fs.readdirSync(docsDir)) {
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
          const key = `${version} ${target}`;
          if (!broken.has(key)) broken.set(key, path.relative(staticDir, file));
        }
      }
    }
  }
}

const keys = [...broken.keys()].sort();
if (flag('--write-baseline')) {
  fs.writeFileSync(
    baselineFile,
    `# Internal links already broken in the archive content; see scripts/deploy/check-links.js.\n# "<version> <link target>". Regenerate with: node scripts/deploy/check-links.js --write-baseline\n${keys.join('\n')}\n`,
  );
  console.log(`>> wrote ${keys.length} known broken links to ${baselineFile}`);
  process.exit(0);
}

const known = new Set(
  fs.existsSync(baselineFile)
    ? fs.readFileSync(baselineFile, 'utf8').split('\n').filter((l) => l && !l.startsWith('#'))
    : [],
);
const versionsChecked = new Set(fs.readdirSync(docsDir));
const fresh = keys.filter((k) => !known.has(k));
const fixed = [...known].filter((k) => versionsChecked.has(k.split(' ')[0]) && !broken.has(k));

console.log(`>> checked ${links} internal links on ${pages} pages in ${versionsChecked.size} versions`);
console.log(`>> broken: ${keys.length} distinct targets (${keys.length - fresh.length} known, ${fresh.length} new)`);
if (fixed.length) {
  console.log(`>> ${fixed.length} known broken links now resolve; prune them with --write-baseline`);
}
if (fresh.length) {
  console.log('\nNew broken links (version, target, first page linking to it):');
  for (const k of fresh) console.log(`  ${k}   <- ${broken.get(k)}`);
  process.exit(1);
}

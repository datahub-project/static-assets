#!/usr/bin/env node
//
// Compare the packaged archive (.vercel/output from package-prebuilt.sh) with
// what the all-versions build served:
//
//   node scripts/deploy/check-parity.js [output-dir]
//        [--sitemap <url or file>]   default https://archive.docs.datahub.com/sitemap.xml
//        [--file-list <file>]        "docs/<version>/.../index.html" per line, e.g. a
//                                    file list of a deployed all-versions build
//
// Checks:
//   - every page URL of the reference sitemap (for the versions in the output)
//     is served: a file, or a redirect to one
//   - every file of --file-list exists in the output
//   - every version without a page at its root has the version-root 308
//   - root files: /, /404.html, /sitemap.xml, /archive-versions.json,
//     /archive-versions.js, /img/favicon.ico
// Pages the output has and the reference has not are listed, not failed.
// A sitemap index (what the archive serves once assembled) is followed.
// If the sitemap cannot be fetched, that check is skipped with a warning.
//
'use strict';
const fs = require('fs');
const path = require('path');

const args = process.argv.slice(2);
const opt = (name, dflt) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : dflt;
};
const archiveDir = path.resolve(__dirname, '../..');
const outputDir = path.resolve(args[0] && !args[0].startsWith('--') ? args[0] : path.join(archiveDir, '.vercel/output'));
const staticDir = path.join(outputDir, 'static');
const sitemapSrc = opt('--sitemap', 'https://archive.docs.datahub.com/sitemap.xml');
const fileList = opt('--file-list');

const config = JSON.parse(fs.readFileSync(path.join(outputDir, 'config.json'), 'utf8'));
const redirects = [];
for (const r of config.routes) {
  if (r.handle) break;
  if (r.status >= 300 && r.status < 400) redirects.push({ src: r.src, re: new RegExp(r.src), location: r.headers.Location, status: r.status });
}
const isFile = (p) => {
  try {
    return fs.statSync(p).isFile();
  } catch {
    return false;
  }
};
const onDisk = (u) => {
  const f = path.join(staticDir, decodeURIComponent(u));
  return isFile(f) || isFile(path.join(f, 'index.html')) || isFile(`${f}.html`);
};
function serve(u, hops = 0) {
  const r = redirects.find((x) => x.re.test(u));
  if (!r) return onDisk(u) ? { ok: true, final: u } : { ok: false, final: u };
  if (hops > 5) return { ok: false, final: u };
  const m = u.match(r.re);
  return serve(r.location.replace(/\$(\d)/g, (_, i) => m[+i] || ''), hops + 1);
}

const versions = fs.readdirSync(path.join(staticDir, 'docs')).filter((v) => /^\d+\.\d+\.\d+$/.test(v));
const failures = [];
const fail = (msg) => failures.push(msg);

async function readSitemap(src, depth = 0) {
  const text = /^https?:/.test(src) ? await (await fetch(src)).text() : fs.readFileSync(src, 'utf8');
  const locs = [...text.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1]);
  if (/<sitemapindex/.test(text) && depth < 2) {
    const all = [];
    for (const l of locs) all.push(...(await readSitemap(l, depth + 1)));
    return all;
  }
  return locs.map((l) => new URL(l).pathname);
}

function pagesOf(version) {
  const root = path.join(staticDir, 'docs', version);
  const out = [];
  const walk = (dir) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (e.isDirectory()) {
        if (!(dir === root && e.name === 'assets')) walk(path.join(dir, e.name));
      } else if (e.name === 'index.html') {
        const rel = path.relative(root, dir).split(path.sep).join('/');
        out.push(rel ? `/docs/${version}/${rel}` : `/docs/${version}/`);
      }
    }
  };
  walk(root);
  return out;
}

(async () => {
  console.log(`>> output ${outputDir}: ${versions.length} versions`);

  // root files
  for (const f of ['index.html', '404.html', 'sitemap.xml', 'archive-versions.json', 'archive-versions.js', 'img/favicon.ico']) {
    if (!isFile(path.join(staticDir, f))) fail(`root file missing: /${f}`);
  }

  // version-root redirects
  for (const v of versions) {
    const hasRoot = isFile(path.join(staticDir, 'docs', v, 'index.html'));
    const r = redirects.find((x) => x.re.test(`/docs/${v}`) && x.re.test(`/docs/${v}/`));
    if (!hasRoot && !r) fail(`no version-root redirect for ${v}`);
    if (r && !serve(`/docs/${v}`).ok) fail(`version-root redirect for ${v} leads nowhere`);
  }

  // reference sitemap
  let reference = null;
  try {
    reference = await readSitemap(sitemapSrc);
  } catch (e) {
    console.warn(`WARNING: could not read sitemap ${sitemapSrc}: ${e.message}; skipping the sitemap check`);
  }
  if (reference) {
    const byVersion = new Map();
    for (const u of reference) {
      const m = u.match(/^\/docs\/(\d+\.\d+\.\d+)(\/|$)/);
      if (!m) continue;
      if (!byVersion.has(m[1])) byVersion.set(m[1], new Set());
      byVersion.get(m[1]).add(u.replace(/\/$/, '') || '/');
    }
    console.log(`>> sitemap ${sitemapSrc}: ${reference.length} URLs`);
    for (const v of versions) {
      const ref = byVersion.get(v);
      const ours = new Set(pagesOf(v).map((u) => u.replace(/\/$/, '')));
      if (!ref) {
        console.log(`   ${v}: not in the reference sitemap (${ours.size} pages here)`);
        continue;
      }
      const missing = [...ref].filter((u) => !serve(u).ok);
      const extra = [...ours].filter((u) => !ref.has(u));
      console.log(`   ${v}: reference ${ref.size}, here ${ours.size}, missing ${missing.length}, extra ${extra.length}`);
      for (const u of missing) fail(`${u} (in the sitemap) is not served`);
      for (const u of extra.slice(0, 20)) console.log(`      extra: ${u}`);
    }
    const notHere = [...byVersion.keys()].filter((v) => !versions.includes(v));
    if (notHere.length) console.log(`   in the sitemap but not in this output: ${notHere.join(', ')}`);
  }

  // file list
  if (fileList) {
    const files = fs.readFileSync(fileList, 'utf8').split('\n').map((l) => l.trim()).filter(Boolean);
    const missing = files.filter((f) => !isFile(path.join(staticDir, f)));
    console.log(`>> file list ${fileList}: ${files.length} files, ${missing.length} missing`);
    for (const f of missing) fail(`${f} (in the file list) is missing`);
  }

  if (failures.length) {
    console.log(`\n${failures.length} parity failures:`);
    for (const f of failures.slice(0, 200)) console.log(`  ${f}`);
    process.exit(1);
  }
  console.log('>> parity OK');
})();

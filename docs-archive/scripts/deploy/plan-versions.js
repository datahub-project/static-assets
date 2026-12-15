#!/usr/bin/env node
//
// Work out which archive versions need building, for the docs-archive workflow.
//
//   node scripts/deploy/plan-versions.js [--stored <file>] [--force]
//
// Every version gets a fingerprint of everything its build depends on, from
// the git objects at HEAD:
//   - its own content: versioned_docs/version-<v>/ and its sidebar file
//   - what every version shares: src/ (theme, components), static/, the
//     configs, package.json / package-lock.json, build-version.sh and
//     versions.json
// A stored build is named docs-archive-<version>-<fingerprint>.tgz, so a
// version needs building when no stored build has its current name: new
// version, content changed, shared inputs changed, or never stored.
//
// versions.json is in the shared inputs because every version's dropdown
// lists the versions known when it was built: adding a version rebuilds all of
// them. Once older versions can learn the list at run time (see the PR that
// added this), it can come out, and adding a version builds only that one.
//
// --stored: file with the names of the stored builds (release assets), one per
// line. --force: build every version.
//
// Prints JSON: {"versions": [{"version", "fingerprint", "asset", "build"}],
//               "build": [...versions to build], "all": [...all versions]}
//
'use strict';
const { execFileSync } = require('child_process');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

// Bump to rebuild every version, e.g. after a change the inputs below miss.
const BUILD_FORMAT = 'v1';

const args = process.argv.slice(2);
const opt = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};
const force = args.includes('--force');
const storedFile = opt('--stored');
const stored = new Set(
  storedFile && fs.existsSync(storedFile)
    ? fs.readFileSync(storedFile, 'utf8').split('\n').map((l) => l.trim()).filter(Boolean)
    : [],
);

const archiveDir = path.resolve(__dirname, '../..');
const git = (...a) => execFileSync('git', a, { cwd: archiveDir, encoding: 'utf8' }).trim();
const prefix = git('rev-parse', '--show-prefix'); // "docs-archive/"
const object = (rel) => {
  try {
    return git('rev-parse', `HEAD:${prefix}${rel}`);
  } catch {
    return 'none';
  }
};

const SHARED = [
  'src',
  'static',
  'docusaurus.version.config.js',
  'docusaurus.single.config.js',
  'sidebars.js',
  'babel.config.js',
  'package.json',
  'package-lock.json',
  'scripts/deploy/build-version.sh',
  'versions.json',
];
const shared = SHARED.map((p) => `${p}=${object(p)}`).join('\n');

const versions = JSON.parse(fs.readFileSync(path.join(archiveDir, 'versions.json'), 'utf8'));
const plan = versions.map((version) => {
  const own = [
    `versioned_docs/version-${version}=${object(`versioned_docs/version-${version}`)}`,
    `versioned_sidebars/version-${version}-sidebars.json=${object(`versioned_sidebars/version-${version}-sidebars.json`)}`,
  ].join('\n');
  const fingerprint = crypto
    .createHash('sha256')
    .update(`${BUILD_FORMAT}\n${version}\n${own}\n${shared}\n`)
    .digest('hex')
    .slice(0, 16);
  const asset = `docs-archive-${version}-${fingerprint}.tgz`;
  return { version, fingerprint, asset, build: force || !stored.has(asset) };
});

process.stdout.write(
  `${JSON.stringify({
    versions: plan,
    build: plan.filter((p) => p.build).map((p) => p.version),
    all: versions,
  })}\n`,
);

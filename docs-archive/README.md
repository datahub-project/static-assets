# DataHub Legacy Docs Archive

This directory contains the static archive for older, legacy versions of DataHub documentation: every version listed in [`versions.json`](versions.json), served at archive.docs.datahub.com.

To keep the main `datahub` repository lightweight and ensure fast CI/CD pipelines, these legacy versions have been decoupled and are hosted here. They are built using [Docusaurus 2](https://docusaurus.io/).

## Local Development

To run the archive locally, you will need Node.js 20 or newer (see `engines` in `package.json`).

### 1. Install Dependencies
```bash
npm install
```

### 2. Start the Server
Because this archive contains over a dozen full versions of the documentation, it requires a higher memory heap to compile. You may need to set the `NODE_OPTIONS` environment variable before starting or building.
```bash
export NODE_OPTIONS=--max-old-space-size=8192
npm start
```

This command starts a local development server at `http://localhost:3000`.

### 3. Build the Site
The deployed site is built one version at a time; each version is its own Docusaurus site at `/docs/<version>/`. To build one version (~6 GB of heap, a few minutes):
```bash
scripts/deploy/build-version.sh 1.8.0
```
See [`scripts/deploy/README.md`](scripts/deploy/README.md) for assembling all versions, CI and deploying.

The all-versions build below needs a 24 GB heap at 18 versions and fails at 19 (webpack: `RangeError: Invalid string length`, even with 24 GB), so it is no longer how the site is deployed.

For all-versions builds, you may need increased memory:
```bash
export NODE_OPTIONS=--max-old-space-size=8192
npm run build
```

Alternatively, you can use the helper script (recommended):
```bash
npm run build:high-mem
```

> On lower memory settings (4GB–6GB), builds may fail due to the size of the archive.


#### ⚠️ Maintenance Note
Do not upgrade this archive to Docusaurus v3. These legacy versions contain historical MDX 1 syntax. Upgrading to v3 (MDX 2) will cause fatal parsing errors across thousands of older files. Treat this directory as a read-only time capsule unless fixing critical broken links or 404s.

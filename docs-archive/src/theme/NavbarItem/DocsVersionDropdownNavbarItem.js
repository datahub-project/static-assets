// Version dropdown for the per-version archive sites (docusaurus.version.config.js).
//
// Each archive version is its own Docusaurus site at /docs/<version>/, so the
// built-in dropdown only knows that one version. This one lists every version
// of the assembled archive and links across sites with plain page loads.
//
// Which versions are listed:
//   - Server render and first client render use versions.json as it was when
//     this version was built, so the static HTML and hydration always match.
//   - /archive-versions.js (written by scripts/deploy/assemble.sh, loaded as a
//     blocking <head> script) sets window.__DH_ARCHIVE_VERSIONS__ to the
//     versions of the assembled archive. A layout effect swaps to that list
//     before the browser paints the hydrated navbar, so versions released after
//     this one was built show up without rebuilding it. The menu is closed at
//     that point and the visible label never changes, so nothing flickers.
//
// Switching keeps the current page: the link goes to the same path in the
// other version. On click, a HEAD request checks that page exists there; if it
// does not, the switch goes to the version root, which redirects (308) to the
// version's landing page, like the built-in dropdown falls back to the main doc.
//
// The monolithic (docusaurus.config.js) and single-version
// (docusaurus.single.config.js) builds keep the built-in dropdown.
import React, {useEffect, useLayoutEffect, useState} from 'react';
import OriginalDocsVersionDropdownNavbarItem from '@theme-original/NavbarItem/DocsVersionDropdownNavbarItem';
import DropdownNavbarItem from '@theme/NavbarItem/DropdownNavbarItem';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useLocation} from '@docusaurus/router';
import {useVersions} from '@docusaurus/plugin-content-docs/client';
import buildTimeVersions from '@site/versions.json';

const VERSION_RE = /^\d+\.\d+\.\d+$/;
const ARCHIVE_BASE_RE = /^\/docs\/(\d+\.\d+\.\d+)\/$/;

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

function runtimeVersions() {
  const list = typeof window !== 'undefined' && window.__DH_ARCHIVE_VERSIONS__;
  return Array.isArray(list) ? list.filter((v) => VERSION_RE.test(v)) : null;
}

// Full page load to the same page in another version, or to that version's
// root when the page does not exist there. Modified clicks (new tab etc.) keep
// the browser's default behaviour and go to the same-page link as is.
function switchVersion(e) {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
    return;
  }
  const link = e.currentTarget;
  const target = link.getAttribute('href');
  const fallback = `/docs/${link.getAttribute('data-archive-version')}/`;
  e.preventDefault();
  fetch(target.split('#')[0], {method: 'HEAD'})
    .then((res) => (res.ok ? target : fallback))
    .catch(() => target)
    .then((url) => window.location.assign(url));
}

function ArchiveVersionDropdown({
  mobile,
  currentVersion,
  dropdownActiveClassDisabled,
  dropdownItemsBefore = [],
  dropdownItemsAfter = [],
  docsPluginId,
  ...props
}) {
  const {siteConfig} = useDocusaurusContext();
  const {pathname, search, hash} = useLocation();
  const [version] = useVersions(docsPluginId);
  const [names, setNames] = useState(buildTimeVersions);

  useIsomorphicLayoutEffect(() => {
    const list = runtimeVersions();
    if (list && list.length && list.join('|') !== names.join('|')) {
      setNames(list);
    }
  }, []);

  // path of this page inside the version, e.g. "features/feature-guides/lineage"
  const base = siteConfig.baseUrl;
  const rel = pathname.startsWith(base) ? pathname.slice(base.length) : '';
  const mainDoc = version.docs.find((doc) => doc.id === version.mainDocId);

  const versionLinks = names.filter((n) => VERSION_RE.test(n)).map((name) =>
    name === currentVersion
      ? {
          label: name,
          to: `/${rel}${search}${hash}`,
          isActive: () => true,
        }
      : {
          // pathname:// renders a plain <a> (full page load, not the SPA
          // router) and, with autoAddBaseUrl off, no /docs/<this version>/ prefix
          html: name,
          href: `pathname:///docs/${name}/${rel}${search}${hash}`,
          autoAddBaseUrl: false,
          target: '_self',
          rel: undefined,
          'data-archive-version': name,
          onClick: switchVersion,
          isActive: () => false,
        },
  );

  const items = [...dropdownItemsBefore, ...versionLinks, ...dropdownItemsAfter];
  return (
    <DropdownNavbarItem
      {...props}
      mobile={mobile}
      label={mobile ? 'Versions' : currentVersion}
      to={mobile ? undefined : mainDoc ? mainDoc.path : base}
      items={items}
      isActive={dropdownActiveClassDisabled ? () => false : undefined}
    />
  );
}

export default function DocsVersionDropdownNavbarItem(props) {
  const {siteConfig} = useDocusaurusContext();
  const match = siteConfig.baseUrl.match(ARCHIVE_BASE_RE);
  if (!match) {
    return <OriginalDocsVersionDropdownNavbarItem {...props} />;
  }
  return <ArchiveVersionDropdown {...props} currentVersion={match[1]} />;
}

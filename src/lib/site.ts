export const SITE_NAME = 'AI Knowledge Newsletter';

export const SITE_DESCRIPTION =
  'A weekly briefing of the AI stories that mattered, prepared for Hari Ramachandran. Each story has a plain-English summary, why it matters, and the original source.';

export const OWNER = 'Hari Ramachandran';

/** Project base without a trailing slash. Empty when the site is served from `/`. */
function configuredBase(): string {
  const raw = import.meta.env.BASE_URL || '/';
  if (raw === '/') return '';
  return raw.endsWith('/') ? raw.slice(0, -1) : raw;
}

/**
 * Root-relative URL including the configured base.
 * Accepts a site path (`/issues`) or a pathname that already includes the base.
 * Page URLs have no trailing slash and no `.html`. File URLs such as `/rss.xml` are unchanged.
 */
export function withBase(path: string): string {
  const base = configuredBase();
  let normalized = path.startsWith('/') ? path : `/${path}`;

  if (base && (normalized === base || normalized.startsWith(`${base}/`))) {
    normalized = normalized.slice(base.length) || '/';
    if (!normalized.startsWith('/')) normalized = `/${normalized}`;
  }

  if (normalized.endsWith('/index.html')) {
    normalized = normalized.slice(0, -'/index.html'.length) || '/';
  } else if (normalized.endsWith('.html')) {
    normalized = normalized.slice(0, -'.html'.length);
  }

  if (normalized.length > 1 && normalized.endsWith('/')) {
    normalized = normalized.slice(0, -1);
  }

  if (normalized === '/' || normalized === '') return base || '/';
  return `${base}${normalized}`;
}

/** Comparable form of a pathname, used for the current-page nav state. */
export function pathnameKey(pathname: string): string {
  return withBase(pathname);
}

export function absoluteUrl(site: URL, path: string): string {
  return new URL(withBase(path), site.origin).href;
}

export function xmlEscape(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

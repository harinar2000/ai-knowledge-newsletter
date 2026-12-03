// @ts-check
import { defineConfig } from 'astro/config';

/**
 * Origin for canonical links, the sitemap, and the RSS feed.
 * The project path is `base`, not part of this origin.
 * Override with SITE when the origin changes. No trailing slash.
 * @returns {string}
 */
function resolveSite() {
  const explicit = process.env.SITE?.trim();
  if (explicit) return explicit.replace(/\/$/, '');
  return 'https://harinar2000.github.io';
}

export default defineConfig({
  site: resolveSite(),
  base: '/ai-knowledge-newsletter',
  output: 'static',
  trailingSlash: 'never',
});

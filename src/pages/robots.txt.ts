import type { APIRoute } from 'astro';
import { absoluteUrl, withBase } from '../lib/site';

export const GET: APIRoute = async ({ site }) => {
  const sitemap = site ? absoluteUrl(site, '/sitemap.xml') : withBase('/sitemap.xml');
  const body = `User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};

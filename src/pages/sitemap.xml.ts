import type { APIRoute } from 'astro';
import { getIssues } from '../lib/issues';
import { absoluteUrl, xmlEscape } from '../lib/site';

export const GET: APIRoute = async ({ site }) => {
  if (!site) throw new Error('Site URL is not configured.');

  const issues = await getIssues();
  const newest = issues[0]?.data.date;
  const urls = [
    { loc: absoluteUrl(site, '/'), lastmod: newest },
    { loc: absoluteUrl(site, '/issues'), lastmod: newest },
    ...issues.map((issue) => ({
      loc: absoluteUrl(site, `/issues/${issue.id}`),
      lastmod: issue.data.date,
    })),
  ];

  const body = urls
    .map((url) => {
      const lastmod = url.lastmod ? `\n    <lastmod>${xmlEscape(url.lastmod)}</lastmod>` : '';
      return `  <url>\n    <loc>${xmlEscape(url.loc)}</loc>${lastmod}\n  </url>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};

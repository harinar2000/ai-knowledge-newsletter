import type { APIRoute } from 'astro';
import { getIssues, issueTimestamp } from '../lib/issues';
import { SITE_DESCRIPTION, SITE_NAME, absoluteUrl, xmlEscape } from '../lib/site';

export const GET: APIRoute = async ({ site }) => {
  if (!site) throw new Error('Site URL is not configured.');

  const issues = await getIssues();
  const self = absoluteUrl(site, '/rss.xml');
  const newest = issues[0] ? issueTimestamp(issues[0].data.date).toUTCString() : new Date().toUTCString();

  const items = issues
    .map((issue) => {
      const link = absoluteUrl(site, `/issues/${issue.id}`);
      return `    <item>
      <title>${xmlEscape(issue.data.title)}</title>
      <link>${xmlEscape(link)}</link>
      <guid isPermaLink="true">${xmlEscape(link)}</guid>
      <pubDate>${issueTimestamp(issue.data.date).toUTCString()}</pubDate>
      <description>${xmlEscape(issue.data.summary)}</description>
    </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${xmlEscape(SITE_NAME)}</title>
    <link>${xmlEscape(absoluteUrl(site, '/'))}</link>
    <description>${xmlEscape(SITE_DESCRIPTION)}</description>
    <language>en-us</language>
    <lastBuildDate>${newest}</lastBuildDate>
    <atom:link href="${xmlEscape(self)}" rel="self" type="application/rss+xml"/>
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
    },
  });
};

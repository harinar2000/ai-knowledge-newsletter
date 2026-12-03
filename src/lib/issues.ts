import { getCollection } from 'astro:content';

export async function getIssues() {
  const issues = await getCollection('issues');

  for (const issue of issues) {
    if (issue.id !== issue.data.date) {
      throw new Error(
        `src/content/issues/${issue.id}.md has date "${issue.data.date}". Rename the file to ${issue.data.date}.md so the filename and the date field match.`,
      );
    }

    const prose = (issue.body ?? '').replace(/<!--[\s\S]*?-->/g, '').trim();
    if (prose) {
      throw new Error(
        `src/content/issues/${issue.id}.md has text below the frontmatter. The site does not render the markdown body. Move that text into the frontmatter fields.`,
      );
    }
  }

  return issues.sort((a, b) => (a.data.date < b.data.date ? 1 : a.data.date > b.data.date ? -1 : 0));
}

export function formatIssueDate(iso: string): string {
  const [year, month, day] = iso.split('-').map(Number);
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(year, month - 1, day)));
}

export function issueTimestamp(iso: string): Date {
  const [year, month, day] = iso.split('-').map(Number);
  return new Date(Date.UTC(year, month - 1, day));
}

/** Dateline shown on a story. A four-digit year already in the string is kept. */
export function storyDateline(storyDate: string, issueDate: string): string {
  if (/\b\d{4}\b/.test(storyDate)) return storyDate;
  return `${storyDate}, ${issueDate.slice(0, 4)}`;
}

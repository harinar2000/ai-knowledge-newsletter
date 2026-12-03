# AI Knowledge Newsletter

A static site for Hari Ramachandran’s weekly AI Knowledge Newsletter. Each issue is one Markdown file. The site renders the latest issue on the home page, keeps an archive, and publishes an RSS feed. There is no analytics and no third-party tracking.

## Run it locally

Node.js 22.23.4 or newer.

```bash
npm install
npm run dev
```

Open http://127.0.0.1:43123/ai-knowledge-newsletter

```bash
npm run build
npm run preview
```

`npm run build` writes the site to `dist/`. GitHub Actions runs the same command on every push to `main`.

## Add next week’s issue

Add `src/content/issues/YYYY-MM-DD.md` and push it to `main`. Do not edit any other file. That push publishes the issue.

1. Copy `src/content/issues/_template.md` to `src/content/issues/YYYY-MM-DD.md`.
   The name is the issue date, for example `src/content/issues/2026-12-10.md`.
2. Replace every placeholder in the frontmatter. The `date` field must be the same `YYYY-MM-DD` string as the filename, in quotes: `date: "2026-12-10"`.
3. Leave the markdown body empty, or leave the HTML comment that is already there. Text below the frontmatter is not shown. If any remains, the build fails.
4. Run `npm run build`. A schema error names the file and the field to fix.
5. Commit that one file and push it to `main`.

`_template.md` is not published. Any file whose name is not `YYYY-MM-DD.md` is ignored. Issues are ordered newest first from the `date` field. The page is https://harinar2000.github.io/ai-knowledge-newsletter/issues/YYYY-MM-DD.

## File format

The file is Markdown with YAML frontmatter. These are the only keys. An unknown key fails the build. All prose is a double-quoted single-line string. To include a `"` inside a string, write `\"`.

| Key | Required | What it is |
| --- | --- | --- |
| `title` | yes | Full issue title. Used as the page `<h1>` and the document title. |
| `date` | yes | Quoted `YYYY-MM-DD`. Must match the filename. |
| `summary` | yes | One sentence. Shown under the title, on the home page, in the archive, and in the RSS item. |
| `brief` | yes | List of strings. Rendered as **This week in 30 seconds**. |
| `callout` | no | `{ title, body }`. A note under the 30-second list. Omit the key if there is no note. |
| `stories` | yes | List of stories. At least one. |
| `tools` | no | List of `{ text, url }`. Rendered as **Tools worth trying**. Omit the key if there are none. |
| `extraSources` | no | Bibliography rows that are not already a story source. Omit the key if there are none. |

Story fields:

| Key | What it is |
| --- | --- |
| `section` | One of `top`, `models`, `research`, `business`, `policy`, `health`. |
| `headline` | Story headline. |
| `date` | Short dateline, such as `Dec 10` or `Nov 2026`. |
| `summary` | What happened. |
| `why` | Why it matters. Do not include the label “Why it matters”; the page adds it. |
| `sources` | One or more `{ label, url }`. `url` must start with `http://` or `https://`. |

Section keys are fixed. The page always uses this order, and only shows a section that has stories:

| `section` | Heading |
| --- | --- |
| `top` | Top stories |
| `models` | Models & products |
| `research` | Research |
| `business` | Business & funding |
| `policy` | Policy & regulation |
| `health` | AI in healthcare & pharma |

**This week in 30 seconds**, **Tools worth trying**, and **Sources** are not story sections. They come from `brief`, `tools`, and the story sources. **Sources** lists every story source in story order, then `extraSources`. Use `extraSources` only for a link that has no story. Do not repeat a story URL there.

If a story `date` contains a four-digit year, it is shown as written (`Nov 2026`). Otherwise the site appends the year from the issue `date` (`Dec 10` on a 2026 issue becomes `Dec 10, 2026`). The bibliography keeps the short date.

Minimal issue:

```yaml
---
title: "AI Knowledge Newsletter — Week of Dec 10, 2026"
date: "2026-12-10"
summary: "One sentence teaser for the home page and the archive."
brief:
  - "First thing that mattered this week."
stories:
  - section: "top"
    headline: "Story headline with a \"quoted\" phrase"
    date: "Dec 10"
    summary: "What happened."
    why: "Why a reader should care."
    sources:
      - label: "Publication"
        url: "https://publisher.example/story"
---
```

Replace `https://publisher.example/story` with the real source. A URL containing `example.com` fails the build, so a copied template cannot ship a placeholder link.

A future weekly run should commit only `src/content/issues/YYYY-MM-DD.md` and push that commit to `main`. No component, route, or config change is required. The home page, archive, issue page, sitemap, and RSS feed pick the file up on the next build.

## Deploy on GitHub Pages

The site is a static Astro build. Output is plain files in `dist/`. No database, server, or API key.

The live site is [https://harinar2000.github.io/ai-knowledge-newsletter/](https://harinar2000.github.io/ai-knowledge-newsletter/).

Pushes to `main` run `.github/workflows/deploy.yml`. That workflow installs dependencies, runs `npm run build`, and deploys the `dist/` directory to GitHub Pages. The Pages source is GitHub Actions.

`astro.config.mjs` sets `site` to `https://harinar2000.github.io` and `base` to `/ai-knowledge-newsletter`. Pages, styles, the favicon, canonical links, the RSS feed (`/ai-knowledge-newsletter/rss.xml`), and the sitemap all use that project path.

Set `SITE` only when the origin changes. It is the origin with no path and no trailing slash, for example `https://harinar2000.github.io`. The project base stays `/ai-knowledge-newsletter`.

Nothing else is required to publish an issue. There is no analytics account to create and no secret to add.

Read the December 3 issue before sharing the site widely. It includes a note written for internal PAVE / claims-library work, and several stories discuss Pfizer by name.

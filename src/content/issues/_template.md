---
# Copy this file to src/content/issues/YYYY-MM-DD.md
# The filename, without .md, must exactly equal the date field.
# This template is ignored. Only files named YYYY-MM-DD.md are published.
# Do not write the issue below the frontmatter. That text is not rendered.
# Keep each text value on one double-quoted line. Escape an inner " as \".
# Delete callout, tools, or extraSources if this issue does not have them.
# npm run build fails if a field is missing, a key is misspelled, or a URL is not http(s).

title: "AI Knowledge Newsletter — Week of MONTH D, YYYY"
date: "2099-01-01"
summary: "One sentence. This is the home-page teaser and the archive line."

brief:
  - "First bullet of This week in 30 seconds."
  - "Second bullet. Add one quoted string per bullet."

callout:
  title: "Short label for an optional note"
  body: "The note, as one paragraph. Delete this whole callout block if there is no note."

# section must be one of: top, models, research, business, policy, health
#   top      Top stories
#   models   Models & products
#   research Research
#   business Business & funding
#   policy   Policy & regulation
#   health   AI in healthcare & pharma
# Story date is the short dateline, such as "Dec 10" or "Nov 2026".
# If it has no four-digit year, the site adds ", " and the year of the issue date.
stories:
  - section: "top"
    headline: "Story headline"
    date: "Jan 1"
    summary: "What happened, in plain English."
    why: "Why it matters. Do not include the words Why it matters."
    sources:
      - label: "Publication name"
        url: "https://example.com/replace-with-the-real-story"

tools:
  - text: "Tool name: what to try it for."
    url: "https://example.com/replace-with-the-real-tool"

extraSources:
  - title: "Title of a source that is not already attached to a story"
    site: "Publication"
    date: "Jan 1"
    url: "https://example.com/replace-with-the-real-source"
---

<!-- The body of this file is ignored. Put the issue in the frontmatter above. -->

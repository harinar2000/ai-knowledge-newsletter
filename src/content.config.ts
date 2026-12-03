import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const httpUrl = z
  .string()
  .url('Source URL must be a valid URL')
  .refine(
    (value) => value.startsWith('https://') || value.startsWith('http://'),
    'Source URL must start with http:// or https://',
  )
  .refine((value) => !value.includes('example.com'), 'Replace example.com with the real source URL');

const isoDate = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'date must be a quoted YYYY-MM-DD string, for example "2026-12-03"')
  .refine((value) => {
    const [year, month, day] = value.split('-').map(Number);
    const utc = new Date(Date.UTC(year, month - 1, day));
    return utc.getUTCFullYear() === year && utc.getUTCMonth() === month - 1 && utc.getUTCDate() === day;
  }, 'date must be a real calendar day');

const source = z.strictObject({
  label: z.string().min(1),
  url: httpUrl,
});

const story = z.strictObject({
  section: z.enum(['top', 'models', 'research', 'business', 'policy', 'health']),
  headline: z.string().min(1),
  date: z.string().min(1),
  summary: z.string().min(1),
  why: z.string().min(1),
  sources: z.array(source).min(1),
});

const issues = defineCollection({
  loader: glob({
    pattern: '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9].md',
    base: './src/content/issues',
    generateId: ({ entry }) => entry.split('/').pop()?.replace(/\.md$/, '') ?? entry,
  }),
  schema: z.strictObject({
    title: z.string().min(1),
    date: isoDate,
    summary: z.string().min(1),
    brief: z.array(z.string().min(1)).min(1),
    callout: z
      .strictObject({
        title: z.string().min(1),
        body: z.string().min(1),
      })
      .optional(),
    stories: z.array(story).min(1),
    tools: z
      .array(
        z.strictObject({
          text: z.string().min(1),
          url: httpUrl,
        }),
      )
      .optional(),
    extraSources: z
      .array(
        z.strictObject({
          title: z.string().min(1),
          site: z.string().min(1),
          date: z.string().min(1),
          url: httpUrl,
        }),
      )
      .optional(),
  }),
});

export const collections = { issues };

import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    specialism: z.string().optional(),
    region: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const axis = z.object({
  label: z.string(),
  min: z.number(),
  max: z.number(),
  mid: z.number(),
  midLabel: z.string().optional(),
  unit: z.string().optional(),
  ticks: z.array(z.number()).optional(),
});

// Trade & Customs Trends: one documented trend per issue. The frontmatter feeds
// components/TrendBriefing.astro (summary accordion + chart); the markdown body
// is the written briefing below it.
const trends = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/trends' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    issue: z.number().optional(),
    kicker: z.string().optional(),
    headline: z.string().optional(),
    headlineLabel: z.string().optional(),
    summary: z.array(
      z.object({
        label: z.string(),
        items: z.array(
          z.object({
            name: z.string(),
            role: z.string().optional(),
            stat: z.string(),
            note: z.string(),
            source: z.string().url(),
          }),
        ),
      }),
    ),
    // type "bars": rows of values per view. type "quadrant": a market map,
    // every point placed by sourced numbers (x = level, y = change for the
    // selected view/period).
    chart: z.object({
      type: z.enum(['bars', 'quadrant']).default('bars'),
      title: z.string(),
      subtitle: z.string().optional(),
      views: z.array(z.object({ key: z.string(), label: z.string(), total: z.number().optional() })).min(1),
      rows: z.array(z.record(z.string(), z.union([z.string(), z.number()]))).optional(),
      x: axis.optional(),
      y: axis.optional(),
      quadrants: z.object({ tl: z.string(), tr: z.string(), bl: z.string(), br: z.string() }).optional(),
      points: z
        .array(z.object({ label: z.string(), short: z.string(), x: z.number() }).catchall(z.union([z.string(), z.number()])))
        .optional(),
      source: z.string().optional(),
    }),
    snapshot: z.string(),
    disclosure: z.string(),
    sources: z.array(z.object({ title: z.string(), url: z.string().url() })).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { guides, trends };

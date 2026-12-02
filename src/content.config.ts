import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const source = z.object({
  title: z.string(),
  publisher: z.string().optional(),
  url: z.url(),
  date: z.string().optional(),
});

// Every question page. The build fails if a page is missing its review date or sources.
const questions = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/questions' }),
  schema: z.object({
    title: z.string(),
    short: z.string(),
    order: z.number(),
    status: z.enum(['draft', 'published']),
    icon: z.string().default('?'),
    lastReviewed: z.coerce.date(),
    nextReview: z.coerce.date(),
    related: z.array(z.string()).default([]),
    sources: z.array(source).default([]),
    changes: z.array(z.object({ date: z.coerce.date(), note: z.string() })).default([]),
  }),
});

// One file per tracked decision, bill or event.
const tracker = defineCollection({
  loader: glob({ pattern: '**/*.{yaml,yml}', base: './src/content/tracker' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    // 'month' for items where only the month is known (shown as "March 2026").
    datePrecision: z.enum(['day', 'month']).default('day'),
    level: z.enum(['local', 'state', 'federal', 'elsewhere']),
    place: z.string(),
    topics: z.array(z.string()).min(1),
    status: z.enum(['upcoming', 'proposed', 'in-committee', 'passed', 'failed', 'in-effect', 'withdrawn', 'ongoing', 'happened']),
    summary: z.string(),
    howToWeighIn: z.string().optional(),
    relatedQuestion: z.string().optional(),
    sources: z.array(source).min(1),
    addedBy: z.string().default('miles'),
    lastChecked: z.coerce.date(),
  }),
});

export const collections = { questions, tracker };

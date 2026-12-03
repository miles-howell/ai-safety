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
// kind: 'essay' = first-person, Miles's own view. 'breakdown' = neutral, facts and values kept apart.
const questions = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/questions' }),
  schema: z.object({
    title: z.string(),
    short: z.string(),
    order: z.number(),
    kind: z.enum(['essay', 'breakdown']).default('breakdown'),
    status: z.enum(['draft', 'published']),
    icon: z.string().default('?'),
    lastReviewed: z.coerce.date(),
    nextReview: z.coerce.date(),
    related: z.array(z.string()).default([]),
    sources: z.array(source).default([]),
    changes: z.array(z.object({ date: z.coerce.date(), note: z.string() })).default([]),
  }),
});

export const collections = { questions };

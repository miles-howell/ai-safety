import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const source = z.object({
  title: z.string(),
  publisher: z.string().optional(),
  url: z.url(),
  date: z.string().optional(),
});

// Question pages. Only what the site needs to list and link them is required;
// each page is free to take whatever shape suits it.
const questions = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/questions' }),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    status: z.enum(['draft', 'published']),
    // One or two sentences, used in the questions list and as the page description.
    short: z.string().optional(),
    sources: z.array(source).default([]),
  }),
});

export const collections = { questions };

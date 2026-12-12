import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/posts' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().optional(),
    description: z.string(),
    date: z.coerce.date(),
    order: z.number().optional(),
    draft: z.boolean().optional(),
    sources: z.array(z.object({ label: z.string(), url: z.string() })).optional(),
  }),
});

export const collections = { posts };

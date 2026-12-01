import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    lang: z.enum(['es', 'en']),
    silo: z.enum(['software', 'ai', 'courses']),
    urlSlug: z.string(),
    alternateSlug: z.string().optional(),
    updatedAt: z.string(),
    verdict: z.string().optional(),
    primaryAffiliateSlug: z.string().optional(),
    primaryCtaLabel: z.string().optional(),
  }),
});

export const collections = { guides };

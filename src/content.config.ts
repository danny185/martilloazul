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

const landings = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/landings' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    urlSlug: z.string(),
    badge: z.string().optional(),
    headline: z.string(),
    subheadline: z.string(),
    hotmartCheckoutUrl: z.string().url(),
    ctaLabel: z.string().default('Acceder ahora con garantía'),
    priceLabel: z.string().optional(),
    guaranteeText: z.string().default('Garantía de reembolso de 7 días procesada por Hotmart.'),
    bullets: z.array(z.string()).default([]),
    pixelId: z.string().optional(),
    updatedAt: z.string(),
  }),
});

const wiki = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './docs' }),
  schema: z.object({
    title: z.string().optional(),
  }),
});

export const collections = { guides, landings, wiki };

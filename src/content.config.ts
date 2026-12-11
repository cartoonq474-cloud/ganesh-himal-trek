import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum(['route-guides', 'trip-planning', 'people-stories']),
    draft: z.boolean().default(true),
    preview: z.boolean().default(false),
    publishedAt: z.coerce.date().optional(),
    updatedAt: z.coerce.date().optional(),
    hero: image(),
    heroAlt: z.string(),
    heroCaption: z.string().optional(),
    heroCredit: z.object({ name: z.string(), source: z.url(), license: z.string(), licenseUrl: z.url() }).optional(),
    photoCredits: z.array(z.object({ description: z.string(), name: z.string(), source: z.url(), license: z.string(), licenseUrl: z.url(), changes: z.string() })).default([]),
    author: z.object({ name: z.string(), type: z.enum(['Person', 'Organization']).default('Person'), role: z.string().optional(), bio: z.string().optional(), image: z.string().optional(), href: z.string().optional() }).optional(),
    takeaway: z.object({ title: z.string(), text: z.string() }).optional(),
    faqs: z.array(z.object({ question: z.string(), answer: z.string() })).default([]),
    related: z.array(z.object({ title: z.string(), description: z.string(), href: z.string(), label: z.string().optional() })).default([]),
  }),
});
export const collections = { blog };

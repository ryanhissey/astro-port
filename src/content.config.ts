import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
	loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			url: z.url().optional(),
			tags: z.array(z.string()).default([]),
			screenshot: z.optional(image()),
		}),
});

export const collections = { projects };

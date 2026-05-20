import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const notes = defineCollection({
  // 用 glob loader 加载 src/content/notes/ 下所有 markdown
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    description: z.string().optional(),
    published: z.boolean().default(true),
    draft: z.boolean().default(false),
  }),
});

export const collections = { notes };

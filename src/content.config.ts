// Describes the shape of your Projects and Writing files.
// If you add a new field to a Markdown file's frontmatter, add it here too.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) => z.object({
    order: z.number(),
    // true = hidden from the site (a template or work in progress)
    draft: z.boolean().default(false),
    title: z.string(),
    year: z.string(),
    summary: z.string(),
    role: z.string().optional(),
    tags: z.array(z.string()).default([]),
    links: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
    // Put photos in src/assets/projects/ and point to them like "../../assets/projects/photo.jpg".
    // They are resized and compressed automatically when the site is built.
    images: z.array(z.object({ src: image(), alt: z.string(), caption: z.string().optional() })).default([]),
  }),
});

const writing = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    date: z.string().optional(),
    blurb: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, writing };

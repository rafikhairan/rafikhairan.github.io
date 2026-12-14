import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      order: z.number(), // angka terbesar tampil paling atas
      featured: z.boolean().default(false), // true: tampil besar dengan gambar; sisanya masuk daftar
      cover: image().optional(), // tanpa cover, kartu menampilkan ikon teknologinya
      coverAlt: z.string().default(''),
      gallery: z.array(z.object({ image: image(), alt: z.string() })).default([]),
      tech: z.array(z.string()).default([]),
      demo: z.url().optional(),
      repo: z.url().optional(),
    }),
});

const experience = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/experience' }),
  schema: z.object({
    role: z.string(),
    company: z.string(),
    start: z.coerce.date(),
    end: z.coerce.date().optional(), // kosongkan kalau masih bekerja di sini
  }),
});

export const collections = { projects, experience };

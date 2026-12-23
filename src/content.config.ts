import { defineCollection, reference } from 'astro:content';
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
    projects: z.array(reference('projects')).min(1), // satu project untuk semua poin, atau satu per poin dengan urutan yang sama
  }),
});

// Terjemahan Inggris: hanya teksnya. Gambar, teknologi, dan tanggal tetap diambil dari file bahasa Indonesia.
const projectsEn = defineCollection({
  loader: glob({ pattern: '*/en.md', base: './src/content/projects', generateId: ({ entry }) => entry.split('/')[0] }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    coverAlt: z.string().default(''),
    galleryAlt: z.array(z.string()).default([]), // urutannya sama dengan gallery di index.md
  }),
});

const experienceEn = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/experience/en' }),
  schema: z.object({ role: z.string(), company: z.string() }),
});

export const collections = { projects, experience, projectsEn, experienceEn };

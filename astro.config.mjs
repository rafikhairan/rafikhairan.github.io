// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// SITE_URL dan BASE_PATH diisi otomatis oleh workflow deploy GitHub Pages.
export default defineConfig({
  site: process.env.SITE_URL || 'http://localhost:4321',
  base: process.env.BASE_PATH || '/',
  integrations: [react()],
  vite: { plugins: [tailwindcss()] },
});

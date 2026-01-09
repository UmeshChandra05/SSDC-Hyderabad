import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://umeshchandra05.github.io',
  base: '/SSDC-Hyd/',
  integrations: [sitemap()],
  output: 'static',

  vite: {
    plugins: [tailwindcss()],
  },
});
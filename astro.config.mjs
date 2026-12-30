// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: process.env.PUBLIC_SITE_URL || "https://maximusprime.github.io",
  base: process.env.PUBLIC_BASE_PATH || "/MaximusPrimeSoftware-Web",

  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [sitemap()]
});
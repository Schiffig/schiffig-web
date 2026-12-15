// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://schiffig.ch',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  // Deutsch ist Standard. FR und EN folgen später unter /fr und /en.
  i18n: {
    defaultLocale: 'de',
    locales: ['de', 'fr', 'en'],
    routing: { prefixDefaultLocale: false },
  },
});

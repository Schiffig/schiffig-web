// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import volltexte from './src/integrations/volltexte.mjs';

export default defineConfig({
  site: 'https://schiffig.ch',
  trailingSlash: 'ignore',
  integrations: [sitemap({ filter: (seite) => !seite.includes('/danke') && !seite.includes('/intern') }), volltexte()],
  // CSS direkt ins HTML: spart eine Runde bis zum ersten Bild
  build: { inlineStylesheets: 'always' },
  // Deutsch ist Standard. FR und EN folgen später unter /fr und /en.
  i18n: {
    defaultLocale: 'de',
    locales: ['de', 'fr', 'en'],
    routing: { prefixDefaultLocale: false },
  },
});

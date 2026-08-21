// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // TODO: replace with the real production domain before deploying —
  // required for correct canonical URLs, sitemap.xml and OG tags.
  site: 'https://www.nacemobility.lk',
  integrations: [sitemap()]
});
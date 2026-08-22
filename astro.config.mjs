// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // TODO: replace with the real production domain before deploying —
  // required for correct canonical URLs, sitemap.xml and OG tags.
  site: 'https://www.nacemobility.lk',
  integrations: [sitemap()],
  // Default: prefetch a page's resources when its link is hovered/focused.
  // The Trip Calculator link overrides this to "load" (see Layout.astro)
  // so its heavier map bundle starts fetching right after the current
  // page finishes loading, instead of waiting for a hover.
  prefetch: {
    defaultStrategy: 'hover',
  },
});
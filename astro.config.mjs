import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

const site = process.env.SITE_URL ?? 'https://altocumuli.github.io';

export default defineConfig({
  site,
  integrations: [
    sitemap({
      customPages: [
        new URL('/posts/ep-all-gather/', site).href,
        new URL('/posts/after-all-gather/', site).href,
      ],
    }),
  ],
  markdown: {
    shikiConfig: {
      theme: 'github-light',
      wrap: true,
    },
  },
});

// Astro settings. You normally never need to touch this file.
import { defineConfig } from 'astro/config';

export default defineConfig({
  // Change this if you add a custom domain (used for absolute links/SEO).
  site: 'https://yosephbenjamin.vercel.app',
  build: { format: 'directory' },
  // Fetch a page in the background when its link is hovered, so clicks feel instant.
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
});

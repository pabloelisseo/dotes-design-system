import { defineConfig } from 'astro/config';

export default defineConfig({
  // Set SITE_URL in CI for the preview deployment.
  site: process.env.SITE_URL ?? 'http://localhost:4321',
  trailingSlash: 'always',
  build: { format: 'directory' },
});

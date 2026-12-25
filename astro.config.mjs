import cloudflare from '@astrojs/cloudflare';
import { defineConfig } from 'astro/config';

// Deployment target. Override via environment variables (see .github/workflows/deploy.yml).
// With a custom domain on the root, set SITE_BASE_PATH to "/" and SITE_URL to that domain.
const DEFAULT_SITE_URL = 'https://xandrdevx.github.io';
const DEFAULT_SITE_BASE_PATH = '/time-for-you';

export default defineConfig({
  site: process.env.SITE_URL ?? DEFAULT_SITE_URL,
  base: process.env.SITE_BASE_PATH ?? DEFAULT_SITE_BASE_PATH,
  // Public pages stay prerendered (static); only the backoffice runs on demand in a Cloudflare Worker.
  // 'compile' optimises the photos at build time, so no paid image service is needed.
  adapter: cloudflare({
    imageService: 'compile',
    // Local development and local builds read the local D1 database (`.wrangler/state`). The production
    // build sets USE_REMOTE_DATABASE=true so the prerendered pages get the texts of the live database.
    remoteBindings: process.env.USE_REMOTE_DATABASE === 'true',
  }),
});

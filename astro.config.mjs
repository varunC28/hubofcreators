import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.hubofcreators.com',
  // Serve /our-team-1 without a trailing slash, same as the Wix URLs.
  trailingSlash: 'never',
  build: { format: 'file' },
  devToolbar: { enabled: false },
});

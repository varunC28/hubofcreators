import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.hubofcreators.com',
  // Serve /our-team-1 without a trailing slash, same as the Wix URLs.
  trailingSlash: 'never',
  // Styles sit inside each page, so the browser can draw it without waiting for another file.
  build: { format: 'file', inlineStylesheets: 'always' },
  // Sharpens every picture after shrinking it; see the file.
  image: { service: { entrypoint: './src/image-service.mjs' } },
  devToolbar: { enabled: false },
});

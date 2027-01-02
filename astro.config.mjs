import { existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { defineConfig } from 'astro/config';

/** Leaves out article pictures whose file was deleted, which would otherwise stop the site from publishing. */
const skipMissingPictures = () => (tree, file) => {
  const clean = (node) => {
    node.children = node.children?.filter((child) => {
      const missing = child.type === 'image' && child.url.startsWith('.') && !existsSync(resolve(dirname(file.path), decodeURI(child.url)));
      if (missing) console.warn(`[content] Left out, because its file is missing: ${child.url}`);
      return !missing;
    });
    node.children?.forEach(clean);
  };
  clean(tree);
};

/** The editor at /admin can colour code in 300 programming languages. Nobody needs that here, and it slows down publishing. */
const noCodeColours = {
  name: 'no-code-colours', enforce: 'pre',
  resolveId: (id, from) => (/^@shikijs\/(langs|themes)\//.test(id) && from?.includes('@sveltia') ? '\0no-colours' : null),
  load: (id) => (id === '\0no-colours' ? 'export default []' : null),
};

export default defineConfig({
  site: 'https://www.hubofcreators.com',
  // Serve /our-team-1 without a trailing slash, same as the Wix URLs.
  trailingSlash: 'never',
  // Styles sit inside each page, so the browser can draw it without waiting for another file.
  build: { format: 'file', inlineStylesheets: 'always' },
  // Sharpens every picture after shrinking it; see the file.
  image: { service: { entrypoint: './src/image-service.mjs' } },
  markdown: { remarkPlugins: [skipMissingPictures] },
  vite: { plugins: [noCodeColours], build: { chunkSizeWarningLimit: 4000 } },
  devToolbar: { enabled: false },
});

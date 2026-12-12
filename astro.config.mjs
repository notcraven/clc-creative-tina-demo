import { defineConfig } from 'astro/config';

// Demo lives at https://notcraven.github.io/clc-creative-tina-demo/
export default defineConfig({
  site: 'https://notcraven.github.io',
  base: '/clc-creative-tina-demo',
  trailingSlash: 'always',
  build: { format: 'directory' },
});

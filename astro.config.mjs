import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { satteri } from '@astrojs/markdown-satteri';
import { blogImages } from './src/lib/blog-image-sizes.mjs';

export default defineConfig({
  site: 'https://ganeshhimaltrek.com',
  output: 'static',
  cacheDir: './.astro/cache',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  markdown: { processor: satteri({ hastPlugins: [blogImages()] }) },
  vite: { cacheDir: './.astro/vite', plugins: [tailwindcss()] },
});

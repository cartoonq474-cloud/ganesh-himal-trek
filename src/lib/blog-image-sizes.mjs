import { createHash } from 'node:crypto';

// Keep these aligned with the reading column and container in blog-post.css.
export const heroSizes = '(max-width: 599px) calc(100vw - 32px), (max-width: 1199px) calc(100vw - 48px), (max-width: 1279px) calc(100vw - 80px), 1200px';
export const inlineSizes = '(max-width: 599px) calc(100vw - 34px), (max-width: 807px) calc(100vw - 50px), 758px';

// Sätteri runs this before Astro's image marker, so native Markdown images
// receive responsive build-time transforms without changing how posts are written.
export function blogImages() {
  const transforms = {
    width: 760, widths: [360, 480, 640, 760, 1080, 1280, 1520],
    sizes: inlineSizes, format: 'avif', quality: 50,
    loading: 'lazy', decoding: 'async',
  };
  // Astro hashes processor configuration, not visitor closures. Include the
  // settings in its identity so changes invalidate already-rendered Markdown.
  const version = createHash('sha256').update(JSON.stringify(transforms)).digest('hex').slice(0, 8);
  return {
    name: `responsive-blog-images-${version}`,
    element: {
      filter: ['img'],
      visit(node, ctx) {
        const src = node.properties?.src;
        if (typeof src !== 'string' || !src.includes('/assets/blog/')) return;
        for (const [key, value] of Object.entries(transforms)) ctx.setProperty(node, key, value);
      },
    },
  };
}

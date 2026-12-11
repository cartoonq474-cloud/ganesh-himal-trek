import urlMap from '../data/url-map.json';
import { site } from '../data/site';
import { getBlogPosts, postHref } from '../lib/blog';

export async function GET() {
  const paths = [...urlMap.pages, ...(await getBlogPosts()).filter(post => !post.data.preview).map(post => postHref(post.id))];
  const entries = paths.map(path => `  <url><loc>${new URL(path, site.url).href}</loc></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}

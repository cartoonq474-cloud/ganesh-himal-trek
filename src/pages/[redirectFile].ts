import urlMap from '../data/url-map.json';
import { getBlogPosts, postHref } from '../lib/blog';

// Static hosts supporting _redirects apply these as HTTP redirects before HTML.
// Generic static hosts still have the generated HTML fallback pages.
export function getStaticPaths() {
  return [{ params: { redirectFile: '_redirects' } }];
}

export async function GET() {
  const redirects = Object.entries(urlMap.redirects).flatMap(([from, to]) => [
    `${from} ${to} 301`,
    `${from.slice(0, -1)} ${to} 301`,
  ]);
  const pages = [...urlMap.pages, ...(await getBlogPosts(true)).map(post => postHref(post.id))];
  const trailingSlashes = pages.filter(path => path !== '/').map(path => `${path.slice(0, -1)} ${path} 301`);
  return new Response([...redirects, ...trailingSlashes, ''].join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}

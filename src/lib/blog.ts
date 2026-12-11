import { getCollection } from 'astro:content';
import urlMap from '../data/url-map.json';

export async function getBlogPosts(includePreviews = false) {
  const posts = await getCollection('blog', ({ data }) => (!data.draft && !data.preview) || (includePreviews && data.preview));
  const reserved = new Set([...urlMap.pages, ...Object.keys(urlMap.redirects), '/404/']);
  for (const post of posts) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(post.id) || reserved.has(`/${post.id}/`)) {
      throw new Error(`Blog filename "${post.id}" must be a unique, root-level URL slug.`);
    }
  }
  return posts.sort((a, b) => (b.data.publishedAt?.getTime() ?? 0) - (a.data.publishedAt?.getTime() ?? 0));
}
export const postHref = (id: string) => `/${id}/`;

import { readFile, writeFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { parse, serialize } from 'parse5';

// Keep the normal custom-domain build intact; adapt only the Pages artifact.
const origin = 'https://cartoonq474-cloud.github.io';
const base = '/ganesh-himal-trek';
const originalOrigin = 'https://ganeshhimaltrek.com';
const withBase = path => path === base || path.startsWith(`${base}/`) ? path : `${base}${path}`;
function rewriteUrl(value) {
  if (value.startsWith('/') && !value.startsWith('//')) return withBase(value);
  if (value === originalOrigin || value.startsWith(`${originalOrigin}/`)) {
    const url = new URL(value);
    return origin + withBase(url.pathname) + url.search + url.hash;
  }
  // Share links contain an encoded canonical URL inside an external URL.
  if (/^https?:/.test(value) && value.includes(encodeURIComponent(originalOrigin))) {
    const url = new URL(value);
    for (const [key, part] of url.searchParams) {
      if (part.startsWith(originalOrigin)) url.searchParams.set(key, rewriteUrl(part));
    }
    return url.href;
  }
  return value;
}
function rewriteJson(value) {
  if (typeof value === 'string') return rewriteUrl(value);
  if (Array.isArray(value)) return value.map(rewriteJson);
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([key, part]) => [key, rewriteJson(part)]));
  return value;
}
function visit(node) {
  const attrs = node.attrs || [];
  for (const attr of attrs) {
    if (['href', 'src', 'action', 'poster'].includes(attr.name)) attr.value = rewriteUrl(attr.value);
    if (attr.name === 'srcset' && !attr.value.includes('data:')) {
      attr.value = attr.value.split(',').map(candidate => candidate.trim().replace(/^\S+/, rewriteUrl)).join(', ');
    }
    if (node.tagName === 'meta' && attr.name === 'content') {
      if (attrs.some(item => item.name === 'http-equiv' && item.value.toLowerCase() === 'refresh')) {
        attr.value = attr.value.replace(/(url=)(.*)$/i, (_, prefix, url) => prefix + rewriteUrl(url));
      } else attr.value = rewriteUrl(attr.value);
    }
  }
  if (node.tagName === 'script' && attrs.some(attr => attr.name === 'type' && attr.value === 'application/ld+json')) {
    for (const child of node.childNodes || []) if (child.nodeName === '#text') child.value = JSON.stringify(rewriteJson(JSON.parse(child.value)));
  }
  for (const child of node.childNodes || []) visit(child);
  if (node.content) visit(node.content);
}
let pages = 0;
async function walk(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const file = join(directory, entry.name);
    if (entry.isDirectory()) await walk(file);
    else if (entry.name.endsWith('.html')) {
      const document = parse(await readFile(file, 'utf8'));
      visit(document);
      await writeFile(file, serialize(document));
      pages++;
    } else if (entry.name === 'sitemap.xml') {
      const xml = await readFile(file, 'utf8');
      await writeFile(file, xml.replace(/<loc>(.*?)<\/loc>/g, (_, url) => `<loc>${rewriteUrl(url)}</loc>`));
    }
  }
}
await walk('dist');
await writeFile('dist/.nojekyll', '');
console.log(`Prepared ${pages} pages for ${origin}${base}/`);

import { readFile, readdir, stat } from 'node:fs/promises';
import { join } from 'node:path';
import assert from 'node:assert/strict';
import { parse } from 'parse5';

const origin = 'https://cartoonq474-cloud.github.io';
const base = '/ganesh-himal-trek';
const references = new Set();
let pages = 0;
function checkUrl(value, file) {
  if (!value.startsWith('/') || value.startsWith('//')) return;
  assert(value.startsWith(base + '/'), `${file}: URL escapes the Pages site: ${value}`);
  references.add(new URL(value, origin).pathname.slice(base.length));
}
function visit(node, file) {
  for (const attr of node.attrs || []) {
    if (['href', 'src', 'action', 'poster'].includes(attr.name)) checkUrl(attr.value, file);
    if (attr.name === 'srcset' && !attr.value.includes('data:')) {
      attr.value.split(',').forEach(candidate => checkUrl(candidate.trim().split(/\s/)[0], file));
    }
  }
  for (const child of node.childNodes || []) visit(child, file);
  if (node.content) visit(node.content, file);
}
async function walk(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const file = join(directory, entry.name);
    if (entry.isDirectory()) await walk(file);
    else if (entry.name.endsWith('.html')) {
      const html = await readFile(file, 'utf8');
      assert(!html.includes('https://ganeshhimaltrek.com'), `${file}: old canonical origin`);
      assert(!html.includes(base + base), `${file}: duplicate base path`);
      visit(parse(html), file);
      pages++;
    }
  }
}
await walk('dist');
for (const [route, label] of [['/', 'Home'], ['/about-us/', 'About Ganesh Himal Trek']]) {
  const html = await readFile(join('dist', route, 'index.html'), 'utf8');
  assert(html.includes(`href="${base}${route}" aria-current="page">${label}`), `Current navigation missing: ${route}`);
}
for (const reference of references) {
  const file = join('dist', decodeURIComponent(reference), reference.endsWith('/') ? 'index.html' : '');
  assert((await stat(file)).isFile(), `Missing asset or route: ${reference}`);
}
const sitemap = await readFile('dist/sitemap.xml', 'utf8');
assert(!sitemap.includes('https://ganeshhimaltrek.com'));
assert(sitemap.includes(`${origin}${base}/`));
const redirects = JSON.parse(await readFile('src/data/url-map.json', 'utf8')).redirects;
for (const [from, to] of Object.entries(redirects)) {
  const html = await readFile(join('dist', from, 'index.html'), 'utf8');
  assert(html.includes(`url=${base}${to}`), `Meta redirect missing base: ${from}`);
  assert(html.includes(JSON.stringify(base + to)), `Script redirect missing base: ${from}`);
}
console.log(`Verified ${pages} pages, ${references.size} internal routes/assets, sitemap and ${Object.keys(redirects).length} redirects.`);

import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const { pages: staticPages, redirects } = JSON.parse(read('src/data/url-map.json'));
const pages = [...staticPages, '/best-time-for-ganesh-himal-trek/'];
const htmlFor = route => read(`dist${route}index.html`);
const origin = 'https://ganeshhimaltrek.com';

for (const route of pages) {
  assert(/^\/(?:[a-z0-9]+(?:-[a-z0-9]+)*\/)?$/.test(route), `Flat path: ${route}`);
  const html = htmlFor(route);
  assert(html.includes(`rel="canonical" href="${origin}${route}"`), `Canonical: ${route}`);
  assert(html.includes(`property="og:url" content="${origin}${route}"`), `Open Graph: ${route}`);
  assert(!html.includes('http-equiv="refresh"'), `Content page is not a redirect: ${route}`);
  for (const [, href] of html.matchAll(/href="([^"]+)"/g)) {
    const url = new URL(href.replaceAll('&amp;', '&'), origin + route);
    if (url.origin === origin) assert(!redirects[url.pathname], `Active link uses legacy path: ${route} -> ${href}`);
  }
}

const sitemapUrls = [...read('dist/sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
assert.deepEqual(sitemapUrls, pages.map(route => origin + route), 'Sitemap contains only final content URLs');

const rules = read('dist/_redirects').trim().split('\n').map(line => line.trim().split(/\s+/));
assert.equal(new Set(rules.map(rule => rule[0])).size, rules.length, 'No duplicate redirect sources');
for (const [from, to] of Object.entries(redirects)) {
  assert(pages.includes(to), `Redirect destination exists: ${from}`);
  assert(!redirects[to], `No redirect chain: ${from}`);
  for (const source of [from, from.slice(0, -1)]) {
    assert(rules.some(rule => rule[0] === source && rule[1] === to && rule[2] === '301'), `HTTP rule: ${source}`);
  }
  const html = htmlFor(from);
  assert(html.includes(`rel="canonical" href="${origin}${to}"`), `Legacy canonical: ${from}`);
  assert(html.includes(`http-equiv="refresh" content="0;url=${to}"`), `No-JS fallback: ${from}`);
  assert(html.includes('name="robots" content="noindex, nofollow"'), `Legacy noindex: ${from}`);
  const script = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)].map(match => match[1]).join('\n');
  for (const [search, hash] of [['', ''], ['?route=ruby-valley', '#trip-planner'], ['?route=custom&note=a%26b', '#reviews']]) {
    let target;
    vm.runInNewContext(script, { window: { location: { search, hash, replace(value) { target = value; } } } }, { timeout: 1000 });
    assert.equal(target, to + search + hash, `Query/fragment preserved: ${from}`);
  }
}
for (const route of pages.filter(route => route !== '/')) {
  assert(rules.some(rule => rule[0] === route.slice(0, -1) && rule[1] === route && rule[2] === '301'), `Slash normalization: ${route}`);
}
assert.match(htmlFor('/ruby-valley-trek/'), /href="\/contact-us\/\?route=ruby-valley"/, 'Ruby Valley inquiry preselection link');
assert.match(htmlFor('/'), /href="\/contact-us\/\?route=custom"/, 'Custom inquiry preselection link');
console.log(`PASS: ${pages.length} flat pages, ${Object.keys(redirects).length} legacy redirects, ${rules.length} HTTP rules, sitemap, canonical metadata, no legacy internal links, query/fragment preservation.`);

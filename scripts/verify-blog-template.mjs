// Validate the built reusable article and its integration without a browser.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('dist');
const page = fs.readFileSync(path.join(root, 'blog-template/index.html'), 'utf8');
const index = fs.readFileSync(path.join(root, 'blog/index.html'), 'utf8');
const sitemap = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8');
assert.equal((page.match(/<h1\b/g) ?? []).length, 1, 'Article needs exactly one H1');
assert.match(page, /property="og:type" content="article"/);
assert.match(page, /rel="canonical" href="https:\/\/ganeshhimaltrek.com\/blog-template\/"/);
assert.match(page, /Template preview/);
assert.match(page, /noindex, nofollow/);
assert.doesNotMatch(sitemap, /blog-template/, 'Preview must not enter the sitemap');
assert.doesNotMatch(page, /application\/ld\+json/, 'Preview must not advertise a published article');
assert.match(index, /href="\/blog-template\/"/, 'Blog index needs a preview entry point');
const ids = [...page.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]);
assert.equal(ids.length, new Set(ids).size, 'IDs must be unique');
const toc = [...page.matchAll(/href="#([^"]+)"\s+data-toc-link/g)].map(match => match[1]);
assert.equal(toc.length, 7, 'Six content headings and FAQs should enter the contents');
for (const id of toc) assert.ok(ids.includes(id), `Missing contents target: ${id}`);
for (const match of page.matchAll(/href="(#[^"]+)"/g)) assert.ok(ids.includes(match[1].slice(1)), `Broken fragment: ${match[1]}`);
for (const match of page.matchAll(/(?:href|src)="(\/(?!\/)[^"?#]+)[^"]*"/g)) {
  const pathname = decodeURIComponent(match[1]);
  const target = path.join(root, pathname.endsWith('/') ? pathname + 'index.html' : pathname);
  assert.ok(fs.existsSync(target), `Missing linked page or asset: ${pathname}`);
}
assert.match(page, /<table>/, 'Markdown tables should render');
assert.match(page, /<blockquote>/, 'Markdown callouts should render');
assert.match(page, /class="post-faq"[\s\S]*?<details>/, 'FAQs should be native disclosures');
assert.match(page, /srcset="[^"]+800w[^"]+1200w[^"]+1600w/, 'Hero should have responsive variants');
assert.match(page, /data-copy-post hidden/, 'Copy control must stay hidden without JavaScript');
console.log('PASS: article metadata, draft preview exclusion, blog entry point, seven contents targets, unique IDs, all local links/assets, Markdown tables/callouts, native FAQs and responsive hero variants.');

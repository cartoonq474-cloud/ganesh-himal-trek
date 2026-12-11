import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import ts from 'typescript';

const read = file => fs.readFileSync(file, 'utf8');
const html = read('dist/best-time-for-ganesh-himal-trek/index.html');
const canonical = 'https://ganeshhimaltrek.com/best-time-for-ganesh-himal-trek/';
const schema = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
assert.equal(schema.author.name, 'Lal Gurung');
assert.equal(schema.author['@type'], 'Person');
assert.equal(schema.author.url, 'https://ganeshhimaltrek.com/our-team/#lal-gurung');
assert.match(html, /class="post-author"[\s\S]*?src="\/images\/team\/lal-gurung.avif"/);
assert.match(read('dist/our-team/index.html'), /id="lal-gurung"/);
assert(html.indexOf('id="post-author"') > html.indexOf('id="choose-your-season-then-shape-your-journey"'));
assert(html.indexOf('class="post-share"') > html.indexOf('id="post-author"'));
assert.equal((html.match(/class="post-inline-image(?: post-inline-panorama)?"/g) || []).length, 2);
assert.match(html, /class="post-hero"[\s\S]*?ganesh-himal-suryachaur/);
assert.match(html, /<figure class="post-inline-image[^"]*">\s*<p><img/);
assert.doesNotMatch(html, /!\[/, 'Markdown images must render');
assert.doesNotMatch(html, /<figcaption/, 'Published photographs have no caption strips');
assert.match(html, /<details class="post-photo-credits" id="photo-credits">/);
assert(html.indexOf('id="photo-credits"') > html.indexOf('class="post-share"'));
const credits = html.slice(html.indexOf('id="photo-credits"'));
for (const name of ['Shadow Ayush', 'Sudan Shrestha', 'Nr221']) assert(credits.includes(name));
assert.match(html, /photographed at Ghorepani in the Annapurna region/);
for (const name of ['Shadow Ayush', 'Sudan Shrestha', 'Nr221']) assert(html.includes(name), `Photo credit: ${name}`);
for (const [, href] of html.matchAll(/(?:href|src)="(\/(?!\/)[^"?#]+)[^"]*"/g)) {
  assert(fs.existsSync(path.join('dist', href.endsWith('/') ? href + 'index.html' : href)), `Local destination: ${href}`);
}
const hrefs = [...html.matchAll(/href="([^"]+)"/g)].map(match => match[1].replaceAll('&amp;', '&'));
assert.equal(new URL(hrefs.find(href => href.startsWith('https://www.facebook.com/sharer/'))).searchParams.get('u'), canonical);
assert.equal(new URL(hrefs.find(href => href.startsWith('https://twitter.com/intent/'))).searchParams.get('url'), canonical);
assert(new URL(hrefs.find(href => href.startsWith('https://wa.me/?text='))).searchParams.get('text').includes(canonical));
assert(new URL(hrefs.find(href => href.startsWith('mailto:?subject='))).searchParams.get('body').includes(canonical));
assert.match(html, /data-copy-post hidden/);
assert.match(read('dist/blog/index.html'), /ganesh-himal-suryachaur/);

// Exercise the real copy-link handler without opening a sharing destination.
const script = ts.transpileModule(read('src/scripts/blog-post.ts'), { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS } }).outputText;
for (const fail of [false, true]) {
  let handler, copied;
  const button = { hidden: true, addEventListener: (_, fn) => { handler = fn; } };
  const status = { textContent: '' };
  vm.runInNewContext(script, {
    exports: {},
    document: {
      querySelector: selector => selector === '[data-copy-post]' ? button : selector === '.post-copy-status' ? status : null,
      querySelectorAll: () => [],
    },
    window: { matchMedia: () => ({ matches: false, addEventListener() {} }), addEventListener() {}, scrollY: 0, location: { origin: 'http://127.0.0.1:4326', pathname: '/best-time-for-ganesh-himal-trek/' } },
    navigator: { clipboard: { async writeText(value) { if (fail) throw Error('Unavailable'); copied = value; } } },
  });
  assert.equal(button.hidden, false);
  await handler();
  if (fail) assert.match(status.textContent, /copy the address/);
  else { assert.equal(copied, 'http://127.0.0.1:4326/best-time-for-ganesh-himal-trek/'); assert.equal(status.textContent, 'Link copied'); }
}
console.log('PASS: featured and inline photographs, attribution, author profile, author schema, article ordering, blog thumbnail, social-share URLs, copy success/failure and local assets.');

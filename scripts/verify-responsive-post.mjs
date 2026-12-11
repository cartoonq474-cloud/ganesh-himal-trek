import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { heroSizes, inlineSizes } from '../src/lib/blog-image-sizes.mjs';

const html = fs.readFileSync('dist/best-time-for-ganesh-himal-trek/index.html', 'utf8');
const attrs = tag => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map(m => [m[1], m[2]]));
const candidates = tag => (tag.srcset || tag.src).split(',').map(value => {
  const [url, width] = value.trim().split(/\s+/);
  const file = path.join('dist', url);
  assert(fs.existsSync(file), `Missing image ${url}`);
  return { url, file, width: Number.parseInt(width || tag.width), kb: Math.round(fs.statSync(file).size / 1024) };
});
const picture = html.match(/<picture class="post-hero-picture">([\s\S]*?)<\/picture>/)[1];
const sources = [...picture.matchAll(/<source\b[^>]*>/g)].map(match => attrs(match[0]));
assert.equal(sources.length, 3, 'Mobile AVIF/WebP and desktop AVIF');
const mobile = sources.find(source => source.type === 'image/avif' && source.media);
const desktop = sources.find(source => source.type === 'image/avif' && !source.media);
const hero = attrs(picture.match(/<img\b[^>]*>/)[0]);
assert.equal(hero.loading, 'eager');
assert.equal(hero.fetchpriority, 'high');
assert.equal(hero.sizes, heroSizes);
for (const source of [...sources, hero]) {
  assert.equal(source.sizes, heroSizes);
  for (const candidate of candidates(source)) {
    const metadata = await sharp(candidate.file).metadata();
    assert.equal(metadata.width, candidate.width);
    const expectedRatio = source.media ? 16 / 9 : 2.5;
    assert(Math.abs(metadata.width / metadata.height - expectedRatio) < 0.01, 'Correct art-directed aspect ratio');
  }
}
const inline = [...html.matchAll(/<figure class="post-inline-image[^\"]*">([\s\S]*?)<\/figure>/g)].map(match => attrs(match[1].match(/<img\b[^>]*>/)[0]));
assert.equal(inline.length, 2);
for (const image of inline) {
  assert.equal(image.loading, 'lazy');
  assert.equal(image.sizes, inlineSizes);
  assert.equal(Number(image.width), 760);
  assert(candidates(image).length >= 6);
  for (const candidate of candidates(image)) assert(candidate.url.endsWith('.avif'));
}
const socialURL = new URL(html.match(/property="og:image" content="([^"]+)"/)[1]);
const socialFile = path.join('dist', socialURL.pathname);
const socialMetadata = await sharp(socialFile).metadata();
assert.equal(socialMetadata.width, 1200);
assert.equal(socialMetadata.height, 630);
assert(fs.statSync(socialFile).size < 150 * 1024, 'Social preview budget');
const css = fs.readFileSync('src/styles/blog-post.css', 'utf8');
assert(!css.includes('max-height:680px'), 'Old oversized hero rule removed');
assert.match(css, /@media\(max-width:1199px\)/);
assert.match(css, /grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/);
assert.match(fs.readFileSync('src/scripts/blog-post.ts', 'utf8'), /max-width: 1199px/);
// Candidate estimates validate the sizes contract at representative widths.
// These are not browser measurements; a browser can select differently under caching/network policies.
const rows = [360, 390, 768, 1024, 1440].map(viewport => {
  const container = viewport < 600 ? viewport - 32 : viewport < 1200 ? viewport - 48 : Math.min(1200, viewport - 80);
  const reading = Math.min(760, container) - 2;
  const choose = (image, size) => candidates(image).find(candidate => candidate.width >= size * 2) || candidates(image).at(-1);
  const heroCandidate = choose(viewport <= 767 ? mobile : desktop, container);
  const photos = inline.map(image => choose(image, reading));
  if (viewport <= 390) for (const photo of photos) assert(photo.kb < 100, 'Phone inline photo budget at 2x density');
  return { viewport, layout: viewport < 1200 ? 'single column' : 'article + sidebar', heroHeight: Math.round(container / (viewport <= 767 ? 16 / 9 : 2.5)), heroKB: heroCandidate.kb, panoramaKB: photos[0].kb, forestKB: photos[1].kb };
});
fs.writeFileSync('.qa/responsive-image-report.json', JSON.stringify({ candidateEstimatesAt2x: rows, socialKB: Math.round(fs.statSync(socialFile).size / 1024), browserMeasurements: false }, null, 2));
console.table(rows);
console.log('PASS: responsive variants, art-directed crops, loading priorities, image dimensions, phone budgets, social preview and matching layout breakpoints.');

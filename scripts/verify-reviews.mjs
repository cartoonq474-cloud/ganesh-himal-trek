import { createRequire } from 'node:module';
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
const require = createRequire('C:/Users/ASUS/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/package.json');
const { chromium } = require('playwright');
const base = process.env.TEST_BASE_URL || 'http://127.0.0.1:4327';
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' });
const page = await context.newPage();
const errors = [];
const externalRequests = [];
page.on('pageerror', error => errors.push(error.message));
page.on('request', request => { if (!request.url().startsWith(base) && /^https?:/.test(request.url())) externalRequests.push(request.url()); });
await fs.mkdir('.qa', { recursive: true });
try {
  assert.equal((await page.goto(base, { waitUntil: 'networkidle' })).status(), 200);
  const reviews = page.locator('#reviews');
  assert.equal(await reviews.evaluate(el => el.previousElementSibling.id), 'inclusions');
  assert.equal(await page.locator('.home-section-nav a[href="#reviews"]').count(), 1);
  assert.doesNotMatch(await reviews.textContent(), /Design preview|Sample layouts|Layout sample|Profile not connected|Temporary Everest-region|Sample traveller/);
  assert.equal(await reviews.locator('.review-rating').count(), 0, 'Individual ratings are not inferred from platform aggregates');
  assert.equal(await page.locator('video, iframe').count(), 0, 'No player loads before interaction');
  const category = name => page.getByRole('tab', { name, exact: true });
  await category('Customer Reviews').focus();
  await page.keyboard.press('Home');
  assert.equal(await category('Customer Reviews').getAttribute('aria-selected'), 'true');
  assert.equal(await page.locator('#review-panel-videos').count(), 0);
  assert.equal(await page.locator('#review-customer-rail .review-card').count(), 6);
  assert.match(await reviews.textContent(), /Selected review summaries/);
  assert.doesNotMatch(await reviews.textContent(), /Nepal Intrepid Treks/);
  await category('Customer Reviews').focus();
  await page.keyboard.press('End');
  assert.equal(await category('Platform Reviews').getAttribute('aria-selected'), 'true');
  for (const platform of ['Google', 'Tripadvisor']) {
    await category(platform === 'Google' ? 'Google Reviews' : platform).click();
    assert.match(await page.locator('#review-panel-' + platform.toLowerCase()).innerText(), /Traveller reviews on/);
  }
  await category('Google Reviews').focus();
  await page.keyboard.press('ArrowLeft');
  assert.equal(await category('Tripadvisor').getAttribute('aria-selected'), 'true', 'Nested tabs wrap');

  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    for (const name of ['Customer Reviews', 'Platform Reviews']) {
      await category(name).click();
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, `${name} overflow at ${width}`);
      if (name === 'Platform Reviews') await category('Google Reviews').click();
      if ([390, 1440].includes(width)) await reviews.screenshot({ path: `.qa/reviews-${name.split(' ')[0].toLowerCase()}-${width}.png` });
    }
  }

  await category('Customer Reviews').click();
  assert.equal(await reviews.locator('[data-review-video]').count(), 0, 'Photographs do not have non-working Play buttons');

  await page.setViewportSize({ width: 390, height: 844 });
  for (const [name, railId, nextName, previousName] of [
    ['Customer Reviews', 'review-customer-rail', 'Next customer reviews', 'Previous customer reviews'],
  ]) {
    await category(name).click();
    const rail = page.locator('#' + railId);
    await rail.evaluate(el => { el.scrollLeft = 0; });
    await page.waitForFunction(id => document.querySelector(`[data-rail-controls="${id}"] [data-direction="-1"]`).disabled, railId);
    await page.getByRole('button', { name: nextName, exact: true }).click();
    await page.waitForFunction(id => document.getElementById(id).scrollLeft > 10, railId);
    await rail.evaluate(el => { el.scrollLeft = el.scrollWidth; });
    await page.waitForFunction(id => document.querySelector(`[data-rail-controls="${id}"] [data-direction="1"]`).disabled, railId);
    await page.getByRole('button', { name: previousName, exact: true }).click();
    await page.waitForFunction(id => !document.querySelector(`[data-rail-controls="${id}"] [data-direction="1"]`).disabled, railId);
  }

  const noJs = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const fallback = await noJs.newPage();
  await fallback.goto(base);
  for (const id of ['customers', 'platforms', 'google', 'tripadvisor']) assert.equal(await fallback.locator('#review-panel-' + id).isVisible(), true, 'No-JS panel: ' + id);
  assert.equal(await fallback.locator('[data-review-video]:visible').count(), 0);
  assert.equal(await fallback.locator('.review-video-direct:visible').count(), 0);
  assert.equal(await fallback.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
  await noJs.close();
  assert.deepEqual(errors, [], 'No client errors');
  assert.deepEqual(externalRequests, [], 'No third-party requests');
  console.log('PASS: placement, visitor-facing copy, no invented ratings or unavailable video controls, keyboard tabs, platform tabs, 5 responsive widths, customer carousel, no-JS fallback, no external requests. Screenshots: .qa/reviews-*.png');
} finally {
  await browser.close();
}

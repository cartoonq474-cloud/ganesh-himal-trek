import { createRequire } from 'node:module';
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
const require = createRequire('C:/Users/ASUS/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/package.json');
const { chromium } = require('playwright');
const base = process.env.TEST_BASE_URL || 'http://127.0.0.1:4321';
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
const page = await context.newPage();
const errors = [];
const internal = new Set();
const titles = new Set();
const descriptions = new Set();
const routes = ['/', '/trekking-routes/', '/ruby-valley-trek/', '/trekking-permits/', '/about-us/', '/our-team/', '/reviews/', '/blog/', '/how-it-works/', '/contact-us/', '/editorial-policy/', '/privacy-policy/'];
page.on('pageerror', error => errors.push(error.message));
await fs.mkdir('.qa', { recursive: true });
try {
  for (const route of routes) {
    const response = await page.goto(base + route, { waitUntil: 'networkidle' });
    assert.equal(response.status(), 200, route);
    assert.equal(await page.locator('main h1').count(), 1, route);
    assert.equal(await page.locator('meta[name="robots"]').getAttribute('content'), 'noindex, nofollow', route);
    assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'), 'https://ganeshhimaltrek.com' + route);
    const title = await page.title();
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    assert(!titles.has(title), 'Duplicate title: ' + route);
    assert(!descriptions.has(description), 'Duplicate description: ' + route);
    titles.add(title); descriptions.add(description);
    const links = await page.locator('a[href]').evaluateAll(els => els.map(el => el.href));
    for (const href of links) {
      const url = new URL(href);
      if (url.origin === locationOrigin(base)) internal.add(url.pathname + url.search + url.hash);
    }
    for (const width of [320, 390, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 1000 });
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, route + ' overflow at ' + width);
      const badControls = await page.locator('input,select,textarea').evaluateAll(els => els.filter(el => el.getBoundingClientRect().right > innerWidth).length);
      assert.equal(badControls, 0);
    }
    if (['/', '/ruby-valley-trek/', '/contact-us/'].includes(route)) {
      const name = route === '/' ? 'home' : route.includes('ruby') ? 'ruby-valley' : 'inquiry';
      await page.screenshot({ path: '.qa/' + name + '-desktop.png', fullPage: true });
      await page.screenshot({ path: '.qa/' + name + '-desktop-viewport.png' });
      await page.setViewportSize({ width: 390, height: 844 });
      await page.screenshot({ path: '.qa/' + name + '-mobile.png', fullPage: true });
      await page.screenshot({ path: '.qa/' + name + '-mobile-viewport.png' });
    }
  }
  for (const href of internal) {
    const url = new URL(href, base);
    const response = await context.request.get(url.href);
    assert.equal(response.status(), 200, 'Broken link: ' + href);
    if (url.hash) {
      await page.goto(url.href);
      assert.equal(await page.locator('[id="' + decodeURIComponent(url.hash.slice(1)) + '"]').count(), 1, 'Broken anchor: ' + href);
    }
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(base + '/');
  assert.equal(await page.locator('#trek-navigation').isVisible(), false);
  await page.getByRole('button', { name: 'Menu' }).click();
  assert.equal(await page.locator('#trek-navigation').isVisible(), true);
  await page.screenshot({ path: '.qa/mobile-menu.png' });
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('#trek-navigation').isVisible(), false);
  assert.equal(await page.getByRole('button', { name: 'Menu' }).evaluate(el => document.activeElement === el), true);
  await page.getByRole('button', { name: 'Menu' }).click();
  await page.locator('.trek-dropdown summary').filter({ hasText: 'Treks' }).click();
  await page.locator('#trek-navigation').getByRole('link', { name: 'All trekking routes' }).click();
  await page.waitForURL(base + '/trekking-routes/');
  assert.equal(await page.locator('#trek-navigation').isVisible(), false);
  assert.equal(await page.locator('#trek-navigation a[aria-current="page"]').textContent(), 'All trekking routes');
  await page.getByRole('link', { name: 'Explore Ruby Valley', exact: true }).click();
  await page.getByRole('link', { name: 'Plan a Ruby Valley trek', exact: true }).click();
  await page.waitForURL(base + '/contact-us/?route=ruby-valley');
  assert.equal(await page.locator('select[name="route"]').inputValue(), 'ruby-valley');
  await page.getByRole('button', { name: 'Prepare my WhatsApp message' }).click();
  assert.equal(await page.locator('#whatsapp-send').isVisible(), false);
  await page.locator('input[name="name"]').fill('   ');
  await page.locator('select[name="group"]').selectOption('2 people');
  await page.getByRole('button', { name: 'Prepare my WhatsApp message' }).click();
  assert.equal(await page.locator('input[name="name"]').evaluate(el => el.validity.valid), false);
  await page.locator('input[name="name"]').fill('Preview Test');
  await page.locator('input[name="month"]').fill('2027-04');
  await page.locator('textarea[name="message"]').fill('10 days & village stays. नमस्ते');
  const requests = [];
  page.on('request', req => requests.push(req.url()));
  await page.getByRole('button', { name: 'Prepare my WhatsApp message' }).click();
  const destination = new URL(await page.locator('#whatsapp-send').getAttribute('href'));
  assert.equal(destination.hostname, 'wa.me');
  assert.equal(destination.pathname, '/9779866735560');
  assert.match(destination.searchParams.get('text'), /Preview Test/);
  assert.match(destination.searchParams.get('text'), /Ruby Valley Trek/);
  assert.match(destination.searchParams.get('text'), /10 days & village stays. नमस्ते/);
  assert.match(await page.locator('#form-status').textContent(), /Nothing has been sent/);
  assert.equal(await page.locator('#whatsapp-send').isVisible(), true);
  assert.equal(requests.length, 0, 'Preparing a draft must not send any request');
  assert.deepEqual(await page.evaluate(() => Object.keys(localStorage)), []);
  await page.locator('select[name="route"]').selectOption('custom');
  assert.equal(await page.locator('#whatsapp-send').isVisible(), false);
  await page.goto(base + '/contact-us/?route=unknown');
  assert.equal(await page.locator('select[name="route"]').inputValue(), 'choose');
  await page.goto(base + '/');
  await page.locator('.home-faq-list details summary').first().click();
  assert.equal(await page.locator('.home-faq-list details').first().getAttribute('open'), '');
  await page.getByRole('button', { name: 'Expand all days' }).click();
  assert.equal(await page.locator('.trip-day[open]').count(), 18);
  assert.equal(await page.locator('.trip-day-gallery a').count(), 72);
  await page.getByRole('link', { name: 'Enlarge preview photo 1 for day 1', exact: true }).click();
  assert.equal(await page.locator('#itinerary-lightbox').isVisible(), true);
  assert.equal(await page.locator('#lightbox-counter').textContent(), '1 of 4');
  await page.getByRole('button', { name: 'Next photo', exact: true }).click();
  assert.equal(await page.locator('#lightbox-counter').textContent(), '2 of 4');
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('#itinerary-lightbox').isVisible(), false);
  await page.getByRole('button', { name: 'Collapse all days' }).click();
  assert.equal(await page.locator('.trip-day[open]').count(), 0);
  const missing = await page.goto(base + '/not-a-real-page/');
  assert.equal(missing.status(), 404);
  assert.match(await page.locator('h1').textContent(), /back on the trail/);
  const noJs = await browser.newContext({ javaScriptEnabled: false });
  const fallback = await noJs.newPage();
  await fallback.goto(base + '/contact-us/');
  assert.equal(await fallback.locator('#planner-fields').getAttribute('disabled'), '');
  assert.equal(await fallback.locator('input[name="name"]').isDisabled(), true);
  assert.equal(await fallback.locator('#trip-planner noscript').isVisible(), true);
  await fallback.setViewportSize({ width: 390, height: 844 });
  assert.equal(await fallback.locator('#trek-navigation').isVisible(), true);
  await fallback.goto(base + '/');
  assert.equal(await fallback.locator('#trek-navigation').isVisible(), true);
  assert.equal(await fallback.locator('#planner-fields').getAttribute('disabled'), '');
  await noJs.close();
  assert.deepEqual(errors, []);
  console.log('PASS: 12 pages, unique metadata/canonicals, all internal links and anchors, 320/390/768/1024/1440px bounds, mobile menu/Escape, FAQ, route-to-inquiry journey, route prefill, required/whitespace validation, correct WhatsApp draft recipient/encoding, no draft network requests or local storage, stale draft reset, no-JS fallback, custom 404 and no browser errors. No messages sent.');
} finally { await browser.close(); }
function locationOrigin(value) { return new URL(value).origin; }

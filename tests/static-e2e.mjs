import { chromium } from 'playwright-core';
import assert from 'node:assert/strict';
import { resolve } from 'node:path';
import { startStaticServer } from './static-server.mjs';

const root = resolve('dist/site');
const server = await startStaticServer(root, 0);
const baseUrl = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch({ executablePath: '/snap/bin/chromium', headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage'] });
const errors = [];

try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  const page = await context.newPage();
  page.on('console', (message) => { if (message.type() === 'error') errors.push(`console: ${message.text()}`); });
  page.on('pageerror', (error) => errors.push(`page: ${error.message}`));
  page.on('response', (response) => { if (response.status() >= 400) errors.push(`http ${response.status()}: ${response.url()}`); });

  await page.goto(`${baseUrl}/`, { waitUntil: 'networkidle' });
  await page.getByRole('heading', { level: 1, name: 'Beautiful moments, thoughtfully created.' }).waitFor();
  assert.equal(await page.locator('h1').count(), 1);
  assert.ok(await page.locator(`a[href="tel:+447523288220"]`).count() >= 1);
  assert.equal(await page.getByRole('link', { name: 'Journal' }).count(), 0);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
  assert.ok(await page.evaluate(() => document.documentElement.classList.contains('lenis')), 'Lenis should initialise');
  const headerCta = page.locator('header .button-primary').first();
  assert.deepEqual(await headerCta.evaluate((element) => {
    const style = getComputedStyle(element);
    return [style.backgroundColor, style.color];
  }), ['rgb(0, 0, 0)', 'rgb(210, 177, 98)']);
  await headerCta.hover();
  await page.waitForTimeout(400);
  assert.equal(await headerCta.evaluate((element) => getComputedStyle(element).backgroundColor), 'rgb(210, 177, 98)');
  await page.mouse.move(0, 0);
  await page.waitForTimeout(850);
  await page.screenshot({ path: '/tmp/olseda-home-desktop-viewport.png' });
  await page.locator('a[href="#services"]').click();
  await page.waitForFunction(() => Math.abs(document.querySelector('#services').getBoundingClientRect().top) < 15);
  assert.notEqual(await page.locator('.scroll-progress').evaluate((element) => element.style.transform), 'scaleX(0)');
  const desktopHeight = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < desktopHeight; y += 700) {
    await page.evaluate((position) => window.scrollTo(0, position), y);
    await page.waitForTimeout(100);
  }
  await page.evaluate(() => scrollTo(0, 0));
  await page.waitForTimeout(800);
  await page.screenshot({ path: '/tmp/olseda-static-desktop.png', fullPage: true });

  await page.goto(`${baseUrl}/services/`, { waitUntil: 'networkidle' });
  await page.screenshot({ path: '/tmp/olseda-services-desktop-viewport.png' });
  const privateCateringCard = page.locator('.service-card').filter({ hasText: 'Private Catering' });
  assert.match(await privateCateringCard.locator('img').getAttribute('src'), /private-catering-hero-v2\.webp$/);
  await privateCateringCard.scrollIntoViewIfNeeded();
  await privateCateringCard.locator('img').waitFor({ state: 'visible' });
  await page.waitForTimeout(350);
  await page.screenshot({ path: '/tmp/olseda-services-private-catering-card.png' });

  await page.goto(`${baseUrl}/services/private-catering/`, { waitUntil: 'networkidle' });
  await page.getByRole('heading', { level: 2, name: 'Made to be shared.' }).waitFor();
  const cateringHero = page.locator('.page-hero-media img');
  assert.match(await cateringHero.getAttribute('src'), /private-catering-hero-v2\.webp$/);
  assert.equal(await cateringHero.evaluate((image) => image.naturalWidth), 2000);
  await page.evaluate(() => scrollTo(0, 0));
  await page.waitForTimeout(350);
  await page.screenshot({ path: '/tmp/olseda-private-catering-hero-desktop.png' });
  assert.equal(await page.locator('[data-gallery-item]').count(), 8);
  const firstGalleryImage = page.locator('[data-gallery-item]').first();
  await firstGalleryImage.click();
  const lightbox = page.locator('[data-gallery-dialog]');
  await lightbox.waitFor({ state: 'visible' });
  assert.match(await lightbox.locator('[data-gallery-caption]').innerText(), /1 of 8/);
  await page.screenshot({ path: '/tmp/olseda-private-catering-lightbox.png' });
  await lightbox.locator('[data-gallery-next]').click();
  assert.match(await lightbox.locator('[data-gallery-caption]').innerText(), /2 of 8/);
  await page.keyboard.press('Escape');
  await lightbox.waitFor({ state: 'hidden' });
  const cateringHeight = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < cateringHeight; y += 650) {
    await page.evaluate((position) => window.scrollTo(0, position), y);
    await page.waitForTimeout(100);
  }
  await page.waitForFunction(() => [...document.querySelectorAll('[data-gallery-item] img')].every((image) => image.complete && image.naturalWidth > 0));
  await page.getByRole('heading', { level: 2, name: 'Made to be shared.' }).scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await page.screenshot({ path: '/tmp/olseda-private-catering-desktop.png' });

  await page.goto(`${baseUrl}/book-your-event/`, { waitUntil: 'networkidle' });
  await page.screenshot({ path: '/tmp/olseda-book-desktop-viewport.png' });
  const form = page.locator('[data-enquiry-form]');
  await form.locator('[name="full_name"]').fill('Website QA');
  await form.locator('[name="email"]').fill('qa@example.com');
  await form.locator('[name="phone"]').fill('+44 7700 900123');
  await form.locator('[name="event_type"]').selectOption({ label: 'Private celebration' });
  await form.locator('[name="venue_or_postcode"]').fill('London SW1A 1AA');
  await form.locator('[name="services"]').first().check();
  await form.locator('[name="event_details"]').fill('A private dinner with event styling and catering.');
  await form.locator('[name="privacy_consent"]').check();
  await form.evaluate((element) => { element.dataset.endpoint = '/api/test-enquiry'; });
  await page.route('**/api/test-enquiry', (route) => route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' }));
  await form.getByRole('button', { name: 'Send my enquiry' }).click();
  await form.locator('[data-form-status].is-success').waitFor();
  assert.match(await form.locator('[data-form-status]').innerText(), /Thank you/);

  const mobile = await context.newPage();
  await mobile.setViewportSize({ width: 390, height: 844 });
  await mobile.goto(`${baseUrl}/`, { waitUntil: 'networkidle' });
  const menuButton = mobile.locator('[data-menu-button]');
  await menuButton.click();
  assert.equal(await menuButton.getAttribute('aria-expanded'), 'true');
  await mobile.locator('[data-mobile-menu]').waitFor({ state: 'visible' });
  const dimensions = await mobile.evaluate(() => ({ viewport: innerWidth, document: document.documentElement.scrollWidth }));
  assert.ok(dimensions.document <= dimensions.viewport + 1, `Mobile overflow: ${JSON.stringify(dimensions)}`);
  await menuButton.click();
  await mobile.waitForTimeout(320);
  await mobile.screenshot({ path: '/tmp/olseda-home-mobile-viewport.png' });
  const mobileHeight = await mobile.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < mobileHeight; y += 650) {
    await mobile.evaluate((position) => window.scrollTo(0, position), y);
    await mobile.waitForTimeout(100);
  }
  await mobile.evaluate(() => scrollTo(0, 0));
  await mobile.waitForTimeout(800);
  await mobile.screenshot({ path: '/tmp/olseda-static-mobile.png', fullPage: true });

  await mobile.goto(`${baseUrl}/services/private-catering/`, { waitUntil: 'networkidle' });
  assert.match(await mobile.locator('.page-hero-media img').getAttribute('src'), /private-catering-hero-v2\.webp$/);
  await mobile.screenshot({ path: '/tmp/olseda-private-catering-hero-mobile.png' });
  assert.equal(await mobile.locator('[data-gallery-item]').count(), 8);
  assert.ok(await mobile.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
  await mobile.locator('[data-gallery-item]').first().scrollIntoViewIfNeeded();
  await mobile.waitForFunction(() => [...document.querySelectorAll('[data-gallery-item] img')].some((image) => image.complete && image.naturalWidth > 0));
  await mobile.waitForTimeout(350);
  await mobile.screenshot({ path: '/tmp/olseda-private-catering-mobile.png' });

  const sweeper = await context.newPage();
  for (const width of [320, 360, 390, 430, 768, 1024, 1440]) {
    await sweeper.setViewportSize({ width, height: 800 });
    await sweeper.goto(`${baseUrl}/`, { waitUntil: 'networkidle' });
    const sweep = await sweeper.evaluate(() => ({ viewport: innerWidth, document: document.documentElement.scrollWidth }));
    assert.ok(sweep.document <= sweep.viewport + 1, `Horizontal overflow at ${sweep.viewport}px: document ${sweep.document}px`);
  }
  await sweeper.close();

  const reduced = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  const reducedPage = await reduced.newPage();
  await reducedPage.goto(`${baseUrl}/`, { waitUntil: 'networkidle' });
  assert.equal(await reducedPage.locator('.service-card').first().evaluate((element) => getComputedStyle(element).opacity), '1');
  await reduced.close();

  assert.deepEqual(errors, [], `Browser errors found:\n${errors.join('\n')}`);
  await context.close();
  console.log('Static E2E passed: desktop, form, navigation, Lenis, motion, reduced motion, and mobile overflow verified.');
} finally {
  await browser.close();
  await new Promise((resolve) => server.close(resolve));
}

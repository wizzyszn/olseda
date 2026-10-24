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
  const secondWebsite = page.getByRole('link', { name: /www\.eventsbyolseda\.com/i });
  assert.equal(await secondWebsite.getAttribute('href'), 'https://www.eventsbyolseda.com');
  assert.equal(await secondWebsite.getAttribute('target'), '_blank');
  assert.match(await secondWebsite.getAttribute('rel'), /noopener/);
  const googleReviewLink = page.getByRole('link', { name: 'Read Google reviews' }).first();
  assert.match(await googleReviewLink.getAttribute('href'), /#lrd=0x48774f006a4959a9:0xd5c8ededc51d7eae/);
  assert.equal(await page.getByRole('link', { name: 'Journal' }).count(), 0);
  assert.match(await page.locator('.service-card').filter({ hasText: 'Drinks Services' }).locator('img').getAttribute('src'), /drinks\/garden-drinks-table\.webp$/);
  assert.match(await page.locator('.service-card').filter({ hasText: "Kids' Experiences" }).locator('img').getAttribute('src'), /kids\/blue-bow-gift-bags\.webp$/);
  assert.match(await page.locator('.service-card').filter({ hasText: 'Event Rentals' }).locator('img').getAttribute('src'), /rentals\/gold-chiavari-table-setting\.webp$/);
  assert.match(await page.locator('.service-card').filter({ hasText: 'Event Decoration' }).locator('img').getAttribute('src'), /event-decoration\/white-green-table-styling\.webp$/);
  assert.equal(await page.locator('img[src$="private-catering/party-feast-platter.webp"]').count(), 1);
  assert.equal(await page.locator('img[src$="event-decoration/black-gold-banquet-table.webp"]').count(), 1);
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
  const drinksCard = page.locator('.service-card').filter({ hasText: 'Drinks Services' });
  assert.match(await drinksCard.locator('img').getAttribute('src'), /drinks\/garden-drinks-table\.webp$/);
  await drinksCard.scrollIntoViewIfNeeded();
  await page.waitForTimeout(350);
  await page.screenshot({ path: '/tmp/olseda-services-drinks-card.png' });
  const kidsCard = page.locator('.service-card').filter({ hasText: "Kids' Experiences" });
  assert.match(await kidsCard.locator('img').getAttribute('src'), /kids\/blue-bow-gift-bags\.webp$/);
  await kidsCard.scrollIntoViewIfNeeded();
  await page.waitForTimeout(350);
  await page.screenshot({ path: '/tmp/olseda-services-kids-card.png' });
  const rentalsCard = page.locator('.service-card').filter({ hasText: 'Event Rentals' });
  assert.match(await rentalsCard.locator('img').getAttribute('src'), /rentals\/gold-chiavari-table-setting\.webp$/);
  await rentalsCard.scrollIntoViewIfNeeded();
  await page.waitForTimeout(350);
  await page.screenshot({ path: '/tmp/olseda-services-rentals-card.png' });

  await page.goto(`${baseUrl}/services/private-catering/`, { waitUntil: 'networkidle' });
  await page.getByRole('heading', { level: 2, name: 'Made to be shared.' }).waitFor();
  const cateringHero = page.locator('.page-hero-media img');
  assert.match(await cateringHero.getAttribute('src'), /private-catering-hero-v2\.webp$/);
  assert.equal(await cateringHero.evaluate((image) => image.naturalWidth), 2000);
  assert.match(await page.locator('main > section.section figure img').first().getAttribute('src'), /private-catering\/party-feast-platter\.webp$/);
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

  await page.goto(`${baseUrl}/services/drinks-services/`, { waitUntil: 'networkidle' });
  assert.match(await page.locator('.page-hero-media img').getAttribute('src'), /drinks\/birthday-cocktail-hero\.webp$/);
  const drinksConversationImage = page.locator('main > section.section figure img').first();
  assert.match(await drinksConversationImage.getAttribute('src'), /drinks\/whiskey-cocktail-display\.webp$/);
  await page.waitForFunction(() => document.querySelector('.page-hero-media img')?.complete);
  await page.waitForTimeout(500);
  await page.screenshot({ path: '/tmp/olseda-drinks-hero-desktop.png' });
  await drinksConversationImage.scrollIntoViewIfNeeded();
  await page.waitForFunction(() => document.querySelector('main > section.section figure img')?.complete);
  await page.waitForTimeout(500);
  await page.screenshot({ path: '/tmp/olseda-drinks-conversation-desktop.png' });
  await page.getByRole('heading', { level: 2, name: 'Refreshments, beautifully presented.' }).waitFor();
  assert.equal(await page.locator('[data-gallery-item]').count(), 11);
  const drinksHeight = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < drinksHeight; y += 650) {
    await page.evaluate((position) => window.scrollTo(0, position), y);
    await page.waitForTimeout(100);
  }
  await page.waitForFunction(() => [...document.querySelectorAll('[data-gallery-item] img')].every((image) => image.complete && image.naturalWidth > 0));
  await page.getByRole('heading', { level: 2, name: 'Refreshments, beautifully presented.' }).scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await page.screenshot({ path: '/tmp/olseda-drinks-gallery-desktop.png' });
  await page.locator('[data-gallery-item]').first().click();
  const drinksLightbox = page.locator('[data-gallery-dialog]');
  await drinksLightbox.waitFor({ state: 'visible' });
  assert.match(await drinksLightbox.locator('[data-gallery-caption]').innerText(), /1 of 11/);
  await page.keyboard.press('Escape');
  await drinksLightbox.waitFor({ state: 'hidden' });

  await page.goto(`${baseUrl}/services/kids-experiences/`, { waitUntil: 'networkidle' });
  const kidsDetailsImage = page.locator('main > section.section figure img').first();
  assert.match(await kidsDetailsImage.getAttribute('src'), /kids\/unique-party-bags\.webp$/);
  await kidsDetailsImage.scrollIntoViewIfNeeded();
  await page.waitForFunction(() => document.querySelector('main > section.section figure img')?.complete);
  await page.waitForTimeout(500);
  await page.screenshot({ path: '/tmp/olseda-kids-details-desktop.png' });
  await page.getByRole('heading', { level: 2, name: 'Treats made for young guests.' }).waitFor();
  assert.equal(await page.locator('[data-gallery-item]').count(), 12);
  const kidsHeight = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < kidsHeight; y += 650) {
    await page.evaluate((position) => window.scrollTo(0, position), y);
    await page.waitForTimeout(100);
  }
  await page.waitForFunction(() => [...document.querySelectorAll('[data-gallery-item] img')].every((image) => image.complete && image.naturalWidth > 0));
  await page.getByRole('heading', { level: 2, name: 'Treats made for young guests.' }).scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await page.screenshot({ path: '/tmp/olseda-kids-gallery-desktop.png' });
  await page.locator('[data-gallery-item]').first().click();
  const kidsLightbox = page.locator('[data-gallery-dialog]');
  await kidsLightbox.waitFor({ state: 'visible' });
  assert.match(await kidsLightbox.locator('[data-gallery-caption]').innerText(), /1 of 12/);
  await page.keyboard.press('Escape');
  await kidsLightbox.waitFor({ state: 'hidden' });

  await page.goto(`${baseUrl}/services/rentals/`, { waitUntil: 'networkidle' });
  assert.match(await page.locator('.page-hero-media img').getAttribute('src'), /rentals\/reception-table-setting\.webp$/);
  const rentalsDetailsImage = page.locator('main > section.section figure img').first();
  assert.match(await rentalsDetailsImage.getAttribute('src'), /rentals\/gold-chiavari-table-setting\.webp$/);
  await page.getByRole('heading', { level: 2, name: 'Rental options at a glance.' }).waitFor();
  const rentalOptionsImage = page.locator('img[src$="rentals/rental-options.webp"]');
  assert.equal(await rentalOptionsImage.count(), 1);
  await rentalOptionsImage.scrollIntoViewIfNeeded();
  await page.waitForFunction(() => document.querySelector('img[src$="rentals/rental-options.webp"]')?.complete);
  await page.waitForTimeout(500);
  await page.screenshot({ path: '/tmp/olseda-rentals-options-desktop.png' });

  await page.goto(`${baseUrl}/services/event-decoration/`, { waitUntil: 'networkidle' });
  assert.match(await page.locator('.page-hero-media img').getAttribute('src'), /event-decoration\/emerald-green-wedding-arch\.webp$/);
  assert.match(await page.locator('main > section.section figure img').first().getAttribute('src'), /event-decoration\/calla-lily-ballroom-styling\.webp$/);
  await page.getByRole('heading', { level: 2, name: 'From tablescapes to full-room styling.' }).waitFor();
  assert.equal(await page.locator('[data-gallery-item]').count(), 11);
  const decorationHeight = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < decorationHeight; y += 650) {
    await page.evaluate((position) => window.scrollTo(0, position), y);
    await page.waitForTimeout(100);
  }
  await page.waitForFunction(() => [...document.querySelectorAll('[data-gallery-item] img')].every((image) => image.complete && image.naturalWidth > 0));
  await page.getByRole('heading', { level: 2, name: 'From tablescapes to full-room styling.' }).scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await page.screenshot({ path: '/tmp/olseda-event-decoration-gallery-desktop.png' });
  await page.locator('[data-gallery-item]').first().click();
  const decorationLightbox = page.locator('[data-gallery-dialog]');
  await decorationLightbox.waitFor({ state: 'visible' });
  assert.match(await decorationLightbox.locator('[data-gallery-caption]').innerText(), /1 of 11/);
  await page.keyboard.press('Escape');
  await decorationLightbox.waitFor({ state: 'hidden' });

  await page.goto(`${baseUrl}/book-your-event/`, { waitUntil: 'networkidle' });
  const enquiryHero = page.locator('.enquiry-hero');
  await enquiryHero.waitFor();
  assert.equal(await page.locator('.page-hero-media').count(), 0);
  assert.equal(await enquiryHero.getByRole('heading', { level: 1, name: 'Let’s plan something memorable.' }).count(), 1);
  assert.equal(await enquiryHero.getByRole('link', { name: 'Start an enquiry' }).getAttribute('href'), '#enquire');
  assert.equal(await enquiryHero.getByRole('link', { name: /Call \+44/ }).getAttribute('href'), 'tel:+447523288220');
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

  await mobile.goto(`${baseUrl}/services/drinks-services/`, { waitUntil: 'networkidle' });
  assert.match(await mobile.locator('.page-hero-media img').getAttribute('src'), /drinks\/birthday-cocktail-hero\.webp$/);
  await mobile.waitForFunction(() => document.querySelector('.page-hero-media img')?.complete);
  await mobile.waitForTimeout(350);
  await mobile.screenshot({ path: '/tmp/olseda-drinks-hero-mobile.png' });
  assert.equal(await mobile.locator('[data-gallery-item]').count(), 11);
  assert.ok(await mobile.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
  await mobile.getByRole('heading', { level: 2, name: 'Refreshments, beautifully presented.' }).scrollIntoViewIfNeeded();
  await mobile.locator('[data-gallery-item]').first().scrollIntoViewIfNeeded();
  await mobile.waitForFunction(() => [...document.querySelectorAll('[data-gallery-item] img')].some((image) => image.complete && image.naturalWidth > 0));
  await mobile.waitForTimeout(350);
  await mobile.screenshot({ path: '/tmp/olseda-drinks-gallery-mobile.png' });

  await mobile.goto(`${baseUrl}/services/kids-experiences/`, { waitUntil: 'networkidle' });
  assert.match(await mobile.locator('main > section.section figure img').first().getAttribute('src'), /kids\/unique-party-bags\.webp$/);
  assert.equal(await mobile.locator('[data-gallery-item]').count(), 12);
  assert.ok(await mobile.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
  await mobile.getByRole('heading', { level: 2, name: 'Treats made for young guests.' }).scrollIntoViewIfNeeded();
  await mobile.locator('[data-gallery-item]').first().scrollIntoViewIfNeeded();
  await mobile.waitForFunction(() => [...document.querySelectorAll('[data-gallery-item] img')].some((image) => image.complete && image.naturalWidth > 0));
  await mobile.waitForTimeout(350);
  await mobile.screenshot({ path: '/tmp/olseda-kids-gallery-mobile.png' });

  await mobile.goto(`${baseUrl}/services/rentals/`, { waitUntil: 'networkidle' });
  assert.match(await mobile.locator('.page-hero-media img').getAttribute('src'), /rentals\/reception-table-setting\.webp$/);
  assert.ok(await mobile.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
  const mobileRentalOptions = mobile.locator('img[src$="rentals/rental-options.webp"]');
  await mobileRentalOptions.scrollIntoViewIfNeeded();
  await mobile.waitForFunction(() => document.querySelector('img[src$="rentals/rental-options.webp"]')?.complete);
  await mobile.waitForTimeout(350);
  await mobile.screenshot({ path: '/tmp/olseda-rentals-options-mobile.png' });

  await mobile.goto(`${baseUrl}/services/event-decoration/`, { waitUntil: 'networkidle' });
  assert.match(await mobile.locator('.page-hero-media img').getAttribute('src'), /event-decoration\/emerald-green-wedding-arch\.webp$/);
  assert.equal(await mobile.locator('[data-gallery-item]').count(), 11);
  assert.ok(await mobile.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
  await mobile.getByRole('heading', { level: 2, name: 'From tablescapes to full-room styling.' }).scrollIntoViewIfNeeded();
  await mobile.locator('[data-gallery-item]').first().scrollIntoViewIfNeeded();
  await mobile.waitForFunction(() => [...document.querySelectorAll('[data-gallery-item] img')].some((image) => image.complete && image.naturalWidth > 0));
  await mobile.waitForTimeout(350);
  await mobile.screenshot({ path: '/tmp/olseda-event-decoration-gallery-mobile.png' });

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

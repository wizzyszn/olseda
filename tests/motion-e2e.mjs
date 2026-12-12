import { chromium } from 'playwright-core';
import assert from 'node:assert/strict';
import { startStaticServer } from './static-server.mjs';
const server = await startStaticServer('dist/site', 0);
const base = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch({ executablePath: '/snap/bin/chromium', args: ['--no-sandbox', '--disable-dev-shm-usage'] });
try {
  const routes = ['/', '/about/', '/services/', '/services/event-decoration/', '/services/private-catering/', '/services/drinks-services/', '/services/kids-experiences/', '/services/rentals/', '/how-it-works/', '/reviews/', '/faq/', '/book-your-event/', '/privacy-policy/', '/404.html'];
  for (const width of [390, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 1000 } });
    const errors = []; page.on('pageerror', error => errors.push(error.message));
    for (const route of routes) {
      await page.goto(`${base}${route}`, { waitUntil: 'networkidle' });
      assert.ok(await page.evaluate(() => document.documentElement.classList.contains('lenis')), `${route}: Lenis initialises`);
      assert.ok(await page.locator('[data-enter]').count() > 0, `${route}: entrances available`);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${route}: no overflow`);
      await page.waitForFunction(() => getComputedStyle(document.querySelector('h1')).opacity === '1');
      assert.equal(await page.locator('h1').evaluate(e => getComputedStyle(e).opacity), '1');
      if (route === '/') {
        const bottom = await page.locator('.album-hero').evaluate(e => e.getBoundingClientRect().bottom);
        assert.ok(Math.abs(bottom - 1000) < 2, `First viewport filled at ${width}: ${bottom}`);
        await page.screenshot({ path: `/tmp/olseda-viewport-hero-${width}.png` });
        await page.locator('a[href="#services"]').click();
        await page.waitForFunction(() => Math.abs(document.querySelector('#services').getBoundingClientRect().top) < 2);
        assert.equal(await page.evaluate(() => location.hash), '#services');
      }
    }
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.waitForTimeout(100);
    assert.equal(await page.evaluate(() => document.documentElement.classList.contains('lenis')), false);
    assert.equal(await page.locator('h1').evaluate(e => getComputedStyle(e).opacity), '1');
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.waitForTimeout(100);
    assert.ok(await page.evaluate(() => document.documentElement.classList.contains('lenis')));
    assert.deepEqual(errors, []);
    await page.close();
  }
  const reduced = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 390, height: 844 } });
  const page = await reduced.newPage(); await page.goto(`${base}/`, { waitUntil: 'networkidle' });
  assert.equal(await page.evaluate(() => document.documentElement.classList.contains('lenis')), false);
  await page.locator('a[href="#services"]').click();
  await page.waitForFunction(() => Math.abs(document.querySelector('#services').getBoundingClientRect().top) < 2);
  await reduced.close();
  console.log('Motion passed on all 14 routes at 390px and 1440px: Lenis, entrance visibility, full first viewport, precise anchors, overflow and live reduced-motion changes.');
} finally { await browser.close(); await new Promise(resolve => server.close(resolve)); }

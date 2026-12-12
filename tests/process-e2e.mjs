import { chromium } from 'playwright-core';
import assert from 'node:assert/strict';
import { startStaticServer } from './static-server.mjs';
const server = await startStaticServer('dist/site', 0);
const base = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch({ executablePath: '/snap/bin/chromium', args: ['--no-sandbox', '--disable-dev-shm-usage'] });
try {
  for (const width of [390, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 1000 } });
    const errors = []; page.on('pageerror', error => errors.push(error.message));
    for (const route of ['/', '/how-it-works/']) {
      await page.goto(`${base}${route}`, { waitUntil: 'networkidle' });
      const deck = page.locator('[data-process-section]');
      assert.equal(await deck.locator('.process-card').count(), 4);
      assert.equal(await deck.locator('.process-imprint[aria-hidden="true"]').count(), 4);
      const positions = await deck.locator('.process-card-wrap').evaluateAll(elements => elements.map(e => e.getBoundingClientRect().top + scrollY));
      for (let i = 0; i < positions.length; i++) {
        const wrapper = deck.locator('.process-card-wrap').nth(i);
        const top = await wrapper.evaluate(e => parseFloat(getComputedStyle(e).top));
        await page.evaluate(y => scrollTo({ top: y, behavior: 'instant' }), positions[i] - top + 2);
        await page.waitForTimeout(100);
        const rect = await wrapper.boundingBox();
        assert.ok(Math.abs(rect.y - top) < 4, `Card ${i} sticks at ${width}: ${rect.y} / ${top}`);
        if (i > 0) {
          const previous = deck.locator('.process-card').nth(i - 1);
          const scale = await previous.evaluate(e => parseFloat(e.style.getPropertyValue('--card-scale')));
          assert.ok(scale < 1 && scale >= .965, 'Covered card recedes');
        }
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
        if (route === '/') await page.screenshot({ path: `/tmp/olseda-process-${width}-stage-${i + 1}.png` });
      }
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.waitForTimeout(100);
      assert.equal(await deck.locator('.process-card-wrap').first().evaluate(e => getComputedStyle(e).position), 'relative');
      assert.equal(await deck.locator('.process-card').first().evaluate(e => getComputedStyle(e).transform), 'none');
      await page.emulateMedia({ reducedMotion: 'no-preference' });
    }
    await page.setViewportSize({ width, height: 600 });
    await page.waitForTimeout(100);
    assert.equal(await page.locator('.process-card-wrap').first().evaluate(e => getComputedStyle(e).position), 'relative');
    assert.deepEqual(errors, []);
    await page.close();
  }
  const native = await browser.newContext({ javaScriptEnabled: false });
  const page = await native.newPage(); await page.goto(`${base}/how-it-works/`);
  assert.equal(await page.locator('.process-card').count(), 4);
  assert.equal(await page.locator('.process-card-wrap').first().evaluate(e => getComputedStyle(e).position), 'relative');
  await native.close();
  console.log('Process deck passed on Home and How It Works at 390px and 1440px: four sticky stages, scroll transforms, no overflow, reduced-motion/live-toggle, short-screen and no-JavaScript fallbacks.');
} finally { await browser.close(); await new Promise(resolve => server.close(resolve)); }

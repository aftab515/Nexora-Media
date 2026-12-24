import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';

const ORIGIN = 'http://127.0.0.1:4173';
const PAGES = { '/social-media-management': 3, '/reels-production': 2, '/meta-ads-management': 2, '/social-media-marketing-faisalabad': 7 };

const browser = await chromium.launch({ headless: true });
try {
  await mkdir('test-artifacts', { recursive: true });

  // Without JavaScript the page still reads as a page.
  const plain = await browser.newPage({ javaScriptEnabled: false });
  await plain.goto(ORIGIN + '/reels-production');
  assert.equal(await plain.locator('.reveal').first().evaluate((node) => getComputedStyle(node).opacity), '1');
  await plain.close();

  // Both currencies: the prerendered page is in rupees, so dollars also prove the handover works.
  for (const [width, timezoneId, lead] of [[360, 'Asia/Karachi', 'PKR'], [768, 'Europe/London', 'USD'], [1440, 'Asia/Karachi', 'PKR']]) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce', timezoneId });
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('response', (response) => { if (response.status() >= 400 && !response.url().includes('/_vercel/')) errors.push(response.url()); });
    for (const [path, packages] of Object.entries(PAGES)) {
      await page.goto(ORIGIN + path, { waitUntil: 'networkidle' });
      const rows = page.locator('[data-package]');
      assert.equal(await rows.count(), packages, 'Packages on ' + path);
      assert.match(await rows.first().innerText(), new RegExp(`^[^]*?${lead} [\\d,]+\\s+a month`), `${lead} leads on ${path}`);
      const link = new URL(await page.locator('h1 ~ div a[href^="https://wa.me/"]').getAttribute('href'));
      assert.equal(link.pathname, '/923097631038');
      await page.getByRole('link', { name: 'See the prices' }).click();
      await page.waitForFunction(() => Math.abs(document.getElementById('prices').getBoundingClientRect().top) < 200);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), `${path} overflows at ${width}`);
      await page.locator('img').evaluateAll((images) => images.forEach((image) => { image.loading = 'eager'; }));
      await page.waitForFunction(() => [...document.images].every((image) => image.complete && image.naturalWidth > 0));
      await page.screenshot({ path: `test-artifacts${path}-${width}.png`, fullPage: true });
    }
    assert.deepEqual(errors, []);
    await page.close();
  }
} finally {
  await browser.close();
}

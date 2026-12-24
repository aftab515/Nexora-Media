import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { mkdir, readFile } from 'node:fs/promises';

const ORIGIN = 'http://127.0.0.1:4173';
const SITE = 'https://nexoramediaofficial.vercel.app';
const PAGES = ['/dental-clinic-marketing', '/beauty-brand-marketing', '/restaurant-marketing'];

// Search engines and link previews read these without running any script.
const sitemap = await readFile('dist/sitemap.xml', 'utf8');
const titles = new Set();
for (const path of PAGES) {
  const html = await readFile(`dist${path}.html`, 'utf8');
  titles.add(html.match(/<title>(.*?)<\/title>/)[1]);
  assert.ok(html.includes(`rel="canonical" href="${SITE}${path}"`), 'Canonical address of ' + path);
  assert.ok(sitemap.includes(`<loc>${SITE}${path}</loc>`), 'Sitemap lists ' + path);
  const data = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.equal(data['@graph'][0].url, SITE + path);
  const image = html.match(/property="og:image" content="([^"]+)"/)[1].replace(SITE, 'dist');
  assert.ok((await readFile(image)).length > 0);
}
assert.equal(titles.size, PAGES.length, 'Every page has its own title');

const browser = await chromium.launch({ headless: true });
try {
  await mkdir('test-artifacts', { recursive: true });
  for (const width of [360, 768, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('response', (response) => { if (response.status() >= 400 && !response.url().includes('/_vercel/')) errors.push(response.url()); });

    for (const path of PAGES) {
      await page.goto(ORIGIN + path, { waitUntil: 'networkidle' });
      assert.equal(await page.locator('h1').count(), 1);

      // Each question swaps in its own sample post.
      const questions = page.getByRole('group', { name: 'Customer questions' }).getByRole('button');
      const headlines = new Set();
      for (let i = 0; i < (await questions.count()); i++) {
        await questions.nth(i).click();
        assert.equal(await questions.nth(i).getAttribute('aria-pressed'), 'true');
        headlines.add(await page.locator('[data-sample-post]').innerText());
      }
      assert.equal(headlines.size, 4, 'Four different sample posts on ' + path);

      // The month shown must match what Standard Growth sells.
      assert.equal(await page.locator('[data-format="Post"]').count(), 14, 'Posts in the sample month of ' + path);
      assert.equal(await page.locator('[data-format="Reel"]').count(), 2, 'Reels in the sample month of ' + path);
      assert.match(await page.locator('#start').innerText(), /PKR 15,000[^]*PKR 30,000[^]*PKR 25,000/);

      const contact = page.locator('#contact');
      await contact.getByLabel('What is it called?').fill('Sample & Sons');
      await contact.getByRole('button', { name: 'Meta Ads' }).click();
      const link = new URL(await contact.getByRole('link', { name: 'Open in WhatsApp' }).getAttribute('href'));
      assert.equal(link.pathname, '/923097631038');
      assert.match(link.searchParams.get('text'), /called Sample & Sons\.[^]*Meta Ads/);
      assert.equal(link.searchParams.get('text'), await contact.locator('[data-message]').evaluate((node) => node.textContent));

      await page.locator('img').evaluateAll((images) => images.forEach((image) => { image.loading = 'eager'; }));
      await page.waitForFunction(() => [...document.images].every((image) => image.complete && image.naturalWidth > 0));
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), `${path} overflows at ${width}`);
      await page.screenshot({ path: `test-artifacts${path}-${width}.png`, fullPage: true });
    }

    // Links back to a home page section land on that section.
    await page.getByRole('link', { name: 'Compare all packages' }).click();
    await page.waitForURL(ORIGIN + '/#packages');
    await page.locator('#packages h2').waitFor();
    await page.waitForFunction(() => Math.abs(document.getElementById('packages').getBoundingClientRect().top) < 200);

    assert.deepEqual(errors, []);
    await page.close();
  }
} finally {
  await browser.close();
}

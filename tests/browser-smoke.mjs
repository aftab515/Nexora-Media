import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';

const browser = await chromium.launch({ headless: true });
try {
  await mkdir('test-artifacts', { recursive: true });
  for (const width of [360, 768, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto('http://127.0.0.1:4173', { waitUntil: 'networkidle' });
    await page.locator('h1').waitFor();
    assert.equal(await page.locator('h1').count(), 1);
    assert.equal(await page.locator('link[rel="icon"]').first().getAttribute('href'), '/favicon-32.png');
    assert.ok(await page.locator('header img[src="/brand/nexora-logo-lockup.webp"]').evaluate(img => img.complete && img.naturalWidth > 0), 'Official logo renders in the header');
    assert.equal(await page.locator('a[href*="bolt.new"], a[href*="stackblitz"], [src*="bolt.new"], [src*="stackblitz"]').count(), 0, 'No builder badge or builder link in the rendered DOM');
    assert.doesNotMatch(await page.locator('body').innerText(), /(?:powered\s+by\s+bolt|built\s+with\s+bolt)/i);
    assert.equal(await page.locator('#industries article[data-industry]').count(), 3, 'Three launch industries');
    assert.equal(await page.locator('#pilot article[data-pilot]').count(), 2, 'Pilot offer section renders');
    assert.match(await page.locator('#pilot a[href^="https://wa.me/"]').getAttribute('href'), /Founding%20Client%20Pilot/);
    assert.equal(await page.locator('a[href="https://www.facebook.com/nexoramedia792"]').count() > 0, true, 'Facebook link present');
    assert.equal(await page.locator('#showcase article').count(), 6);
    const conceptImages = await page.locator('#showcase article').evaluateAll(nodes => nodes.map(node => node.getAttribute('data-concept-image')));
    assert.equal(conceptImages.length, 6);
    assert.equal(new Set(conceptImages).size, 6, 'Duplicate image path in showcase');
    assert.ok(conceptImages.every(src => src?.startsWith('/portfolio/') && !src.includes('overview')), 'Portfolio must use individual campaigns, not collage');
    await page.locator('#showcase').scrollIntoViewIfNeeded();
    await page.locator('#showcase img').evaluateAll(images => images.forEach(image => { image.loading = 'eager'; }));
    await page.waitForFunction(
      () => {
        const images = [...document.querySelectorAll('#showcase img')];
        return images.length === 6 && images.every(img => img.complete && img.naturalWidth > 0);
      },
      undefined,
      { timeout: 20000 }
    );
    assert.equal(await page.locator('#showcase .group img').count(), 6, 'All portfolio artwork must render');
    for (let i = 0; i < 6; i++) {
      await page.locator('#showcase article').nth(i).scrollIntoViewIfNeeded();
      await page.waitForFunction(
        index => document.querySelectorAll('#showcase article')[index]?.closest('.reveal')?.classList.contains('is-visible'),
        i,
        { timeout: 10000 }
      );
    }
    await page.locator('#showcase').screenshot({
      path: 'test-artifacts/portfolio-' + width + '.png',
      style: 'header, a[aria-label="Chat with Nexora Media on WhatsApp"] { visibility: hidden !important; }',
    });
    await page.getByRole('button', { name: 'Healthcare', exact: true }).click();
    assert.equal(await page.locator('#showcase article').count(), 2);
    await page.getByRole('button', { name: 'Beauty & Wellness', exact: true }).click();
    assert.equal(await page.locator('#showcase article').count(), 1);
    await page.getByRole('button', { name: 'International Brands', exact: true }).click();
    assert.equal(await page.locator('#showcase article').count(), 1);
    await page.getByRole('button', { name: 'All', exact: true }).click();
    assert.equal(await page.locator('#showcase article').count(), 6);
    await page.getByRole('button', { name: 'Open Ember & Crust' }).click();
    await page.getByRole('dialog', { name: 'Ember & Crust' }).waitFor();
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('dialog').count(), 0, 'Escape closes the concept');
    assert.equal(await page.evaluate(() => document.activeElement?.getAttribute('aria-label')), 'Open Ember & Crust', 'Focus returns to the concept');
    assert.equal(await page.getByRole('button', { name: 'Play animation' }).count(), 1, 'Reduced motion starts with the hero paused');
    for (const [code, price] of [['USD', 'USD 299'], ['PKR', 'PKR 30,000']]) {
      await page.getByRole('group', { name: 'Currency' }).getByRole('button', { name: code, exact: true }).click();
      assert.match(await page.locator('#packages article').nth(2).innerText(), new RegExp('^[^]*?' + price + ' a month'), code + ' leads the price');
    }
    if (width >= 1024) {
      await page.getByRole('button', { name: 'Show Restaurants & Cafes' }).click();
      await page.getByRole('link', { name: 'Discuss your restaurant' }).waitFor();
    }
    const compare = page.getByRole('slider', { name: 'Compare the unplanned post with the planned one' });
    await compare.focus();
    await page.keyboard.press('Home');
    assert.equal(await compare.inputValue(), '0', 'Before and after works from the keyboard');
    assert.equal(await page.locator('#about').count(), 1);
    assert.equal(await page.locator('#contact').count(), 1);
    assert.equal(await page.locator('#contact a[href^="https://wa.me/"]').count(), 2);
    if (width < 1280) {
      await page.getByRole('button', { name: 'Toggle menu' }).click();
      assert.equal(await page.getByRole('button', { name: 'Toggle menu' }).getAttribute('aria-expanded'), 'true');
      await page.keyboard.press('Escape');
      assert.equal(await page.getByRole('button', { name: 'Toggle menu' }).getAttribute('aria-expanded'), 'false');
    }
    await page.getByRole('button', { name: 'Strategic Reels Production', exact: true }).click();
    await page.getByRole('heading', { name: 'Growth Reels', exact: true }).waitFor();
    await page.getByRole('button', { name: 'Meta Ads Management', exact: true }).click();
    await page.getByRole('heading', { name: 'Advanced Growth', exact: true }).waitFor();
    const planner = page.locator('#audit form');
    await planner.getByRole('button', { name: 'Next' }).click();
    assert.match(await planner.getByRole('alert').innerText(), /business name/, 'An empty answer is explained');
    await page.locator('#brand-name').fill('Sample business');
    await page.keyboard.press('Enter');
    // Tapping a tile moves on by itself; the keyboard picks with arrows and confirms with Enter.
    await planner.getByText('Other Local Business').click();
    await planner.getByRole('heading', { name: 'Where are you right now?' }).waitFor();
    await planner.getByRole('radio').first().focus();
    await page.keyboard.press('ArrowUp');
    assert.equal(await planner.getByRole('radio', { name: 'New brand / Need complete social media setup' }).isChecked(), true);
    await page.keyboard.press('Enter');
    await planner.getByRole('heading', { name: 'What do you want most?' }).waitFor();
    await planner.getByRole('button', { name: 'Back' }).click();
    assert.equal(await planner.getByRole('radio', { name: 'New brand / Need complete social media setup' }).isChecked(), true, 'Back keeps the answer');
    await planner.getByRole('button', { name: 'Next' }).click();
    await planner.getByText('Generate More Sales & WhatsApp Leads').click();
    await page.getByRole('heading', { name: 'Preliminary Growth Recommendations' }).waitFor();
    const link = await page.getByRole('link', { name: /Send Growth Plan to Nexora WhatsApp/ }).getAttribute('href');
    const url = new URL(link);
    assert.equal(url.pathname, '/923097631038');
    assert.ok(url.searchParams.get('text').includes('Sample business'));
    await page.getByRole('button', { name: 'Natural Roman Urdu' }).click();
    await page.getByText(/Assalam-o-Alaikum Sample business team/).waitFor();
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), 'Result overflows at ' + width);
    await page.screenshot({ path: 'test-artifacts/planner-' + width + '.png', fullPage: true });
    await page.getByRole('button', { name: 'Start Another Growth Plan' }).click();
    assert.equal(await page.locator('#brand-name').inputValue(), '');
    await page.locator('#faq summary').first().click();
    assert.equal(await page.locator('#faq details').first().getAttribute('open'), '');
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), 'Page overflows at ' + width);
    assert.deepEqual(errors, []);
    await page.close();
  }
} finally {
  await browser.close();
}

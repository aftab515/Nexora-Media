import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import { join } from 'node:path';

// This is a guard against shipping third-party builder attribution in Nexora's
// deployed files. Legacy Bolt source metadata was removed; builder branding must not appear in dist.
const unwantedAttribution = /(?:\bbolt\.new\b|\bstackblitz\b|powered\s+by\s+bolt|bolt[-_ ]?(?:logo|badge|watermark))/i;

async function textAssets(directory) {
  const output = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) {
      output.push(...await textAssets(path));
    } else if (/\.(?:html|js|css|svg|txt|json)$/i.test(entry.name)) {
      output.push(path);
    }
  }
  return output;
}

test('built website has Nexora identity, official Nexora logo assets, SEO metadata and no builder branding', async () => {
  const html = await readFile('dist/index.html', 'utf8');
  assert.match(html, /<title>Nexora Media\s*\|/);
  assert.match(html, /href="\/favicon-32\.png"/);
  assert.match(html, /<link rel="canonical" href="https:\/\/nexoramediaofficial\.vercel\.app\/"/);
  assert.match(html, /property="og:image" content="https:\/\/nexoramediaofficial\.vercel\.app\/brand\/og-image\.jpg"/);
  const ld = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(ld, 'structured data present');
  assert.equal(JSON.parse(ld[1]).name, 'Nexora Media');
  // Official logo assets ship with the build.
  for (const asset of ['favicon-32.png', 'favicon-48.png', 'apple-touch-icon.png', 'brand/nexora-logo-lockup.webp', 'brand/nexora-logo-full.webp', 'brand/og-image.jpg', 'brand/icon-512.png', 'sitemap.xml']) {
    assert.ok((await stat(join('dist', asset))).size > 0, 'missing ' + asset);
  }
  const files = await textAssets('dist');
  assert.ok(files.some(file => file.endsWith('index.html')));
  for (const file of files) {
    assert.doesNotMatch(await readFile(file, 'utf8'), unwantedAttribution, 'Builder branding in: ' + file);
  }
});

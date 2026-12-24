import test from 'node:test';
import assert from 'node:assert/strict';
import { access, readFile, readdir } from 'node:fs/promises';
import { CATALOGS } from '../src/lib/packages.ts';

// What search engines and link previews receive before any script runs.
const SITE = 'https://nexoramediaofficial.vercel.app';
const files = (await readdir('dist')).filter((name) => name.endsWith('.html'));
const pages = await Promise.all(
  files.map(async (file) => {
    const html = await readFile(`dist/${file}`, 'utf8');
    const path = file === 'index.html' ? '/' : '/' + file.replace('.html', '');
    const body = html.slice(html.indexOf('<body>'));
    const meta = (name) => html.match(new RegExp(`(?:name|property)="${name}"\\s+content="([^"]*)"`))?.[1];
    return { path, html, body, meta, title: html.match(/<title>(.*?)<\/title>/)[1].replaceAll('&amp;', '&') };
  })
);
const plain = (html) => html.replace(/<[^>]+>/g, '').replace(/&#x27;/g, "'").replace(/&amp;/g, '&');

test('every page has its content in the HTML', () => {
  assert.equal(pages.length, 8);
  for (const { path, body } of pages) {
    assert.equal(body.match(/<h1[ >]/g)?.length, 1, `One main heading on ${path}`);
    assert.ok(plain(body).split(/\s+/).length > 500, `Readable text on ${path}`);
  }
});

test('titles and descriptions are unique and fit a search result', () => {
  for (const key of ['title', 'description']) {
    const values = pages.map((page) => (key === 'title' ? page.title : page.meta('description')));
    assert.equal(new Set(values).size, pages.length, `Unique ${key}`);
    values.forEach((value) => assert.ok(value.length <= (key === 'title' ? 60 : 180), `${key} is ${value.length} long: ${value}`));
  }
});

test('addresses agree between canonical links, share tags and the sitemap', async () => {
  const sitemap = await readFile('dist/sitemap.xml', 'utf8');
  const listed = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => url).sort();
  assert.deepEqual(listed, pages.map(({ path }) => SITE + path).sort());
  for (const { path, html, meta } of pages) {
    assert.ok(html.includes(`rel="canonical" href="${SITE}${path}"`), `Canonical on ${path}`);
    assert.equal(meta('og:url'), SITE + path);
    assert.equal(meta('robots'), undefined, `${path} may be indexed`);
  }
});

test('structured data is valid JSON on every page', () => {
  for (const { path, html } of pages) {
    const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
    assert.ok(blocks.length > 0, path);
    blocks.forEach(([, json]) => assert.equal(JSON.parse(json)['@context'], 'https://schema.org'));
  }
});

test('internal links lead to pages that exist, and every page is linked', async () => {
  const linked = new Set();
  for (const { path, body } of pages) {
    for (const [, href] of body.matchAll(/<a [^>]*?href="(\/[^"]*)"/g)) {
      const target = href.split('#')[0];
      if (target !== path) linked.add(target);
      await access(target === '/' ? 'dist/index.html' : `dist${target}.html`);
    }
  }
  assert.deepEqual([...linked].sort(), pages.map(({ path }) => path).sort());
});

test('every price written in a page or its description is a price we sell', () => {
  // The pilot is half of Standard Growth (src/lib/packages.ts).
  const sold = new Set(['PKR 15,000', 'USD 149']);
  for (const { price, usd } of CATALOGS.flatMap((catalog) => catalog.packages)) [price, usd].forEach((value) => sold.add(value.replace(' / Mo', '')));
  for (const { path, html, body, meta } of pages) {
    assert.ok(html.length > 0);
    for (const [price] of (plain(body) + meta('description')).matchAll(/(?:PKR|USD) \d+(?:,\d{3})*/g)) assert.ok(sold.has(price), `${price} on ${path}`);
  }
});

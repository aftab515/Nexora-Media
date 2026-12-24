// Writes each page's content into its built HTML, so search engines, link
// previews and visitors on slow connections get the text without waiting for
// JavaScript. The browser then takes over the same markup (src/mount.tsx).
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { createServer } from 'vite';

const ROOT = /(<div id="root"([^>]*)>)(<\/div>)/;
// Sections fade in with JavaScript. Without it, show them straight away.
const NO_SCRIPT =
  '<noscript><style>.reveal,.reveal-wipe .wipe-text{opacity:1;transform:none;translate:none}.reveal-wipe .wipe{clip-path:none}.words>span>span{transform:none}</style></noscript>';

const server = await createServer({
  appType: 'custom',
  logLevel: 'error',
  server: { middlewareMode: true, hmr: false, ws: false },
  optimizeDeps: { noDiscovery: true },
});
try {
  const { render } = await server.ssrLoadModule('/src/prerender.tsx');
  for (const file of (await readdir('dist')).filter((name) => name.endsWith('.html'))) {
    const html = await readFile(`dist/${file}`, 'utf8');
    const match = html.match(ROOT);
    if (!match) throw new Error(`${file} has no empty root element`);
    const attributes = Object.fromEntries([...match[2].matchAll(/data-(\w+)="([^"]*)"/g)].map(([, key, value]) => [key, value]));
    const content = render(attributes);
    await writeFile(
      `dist/${file}`,
      html.replace('</head>', `  ${NO_SCRIPT}\n  </head>`).replace(ROOT, (_, open, _attributes, close) => open + content + close)
    );
    console.log(`prerendered ${file} (${Math.round(content.length / 1024)} kB)`);
  }
} finally {
  await server.close();
}

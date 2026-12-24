import { StrictMode, type ReactNode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/fraunces/opsz.css';
import '@fontsource-variable/inter/wght.css';
import './index.css';

export const root = document.getElementById('root')!;

/** The build writes each page's content into its HTML (scripts/prerender.mjs). The dev server serves an empty root. */
export function mount(page: ReactNode) {
  const app = <StrictMode>{page}</StrictMode>;
  if (root.hasChildNodes()) hydrateRoot(root, app);
  else createRoot(root).render(app);
}

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import IndustryPage from './IndustryPage.tsx';
import type { IndustryId } from './constants';
import '@fontsource-variable/fraunces/opsz.css';
import '@fontsource-variable/inter/wght.css';
import './index.css';

// Each industry's own HTML file names its page on the root element.
const root = document.getElementById('root')!;

createRoot(root).render(
  <StrictMode>
    <IndustryPage id={root.dataset.industry as IndustryId} />
  </StrictMode>
);

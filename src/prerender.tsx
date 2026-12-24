import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import IndustryPage from './IndustryPage';
import ServicePage from './ServicePage';
import type { IndustryId, ServiceId } from './constants';

/** Used at build time only. Must return the same tree that the browser entries mount. */
export function render({ industry, service }: { industry?: string; service?: string }) {
  return renderToString(
    <StrictMode>
      {industry ? <IndustryPage id={industry as IndustryId} /> : service ? <ServicePage id={service as ServiceId} /> : <App />}
    </StrictMode>
  );
}

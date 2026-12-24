import { Analytics } from '@vercel/analytics/react';
import Navbar from './components/Navbar';
import Contact from './components/Contact';
import FAQ from './components/FAQ';
import Footer, { FloatingWhatsApp } from './components/Footer';
import ServiceHero from './components/service/ServiceHero';
import WorkList from './components/service/WorkList';
import PriceList from './components/service/PriceList';
import FirstSteps from './components/service/FirstSteps';
import { SERVICE_CONTENT } from './lib/services';
import { WHATSAPP_MESSAGES, type ServiceId } from './constants';

export default function ServicePage({ id }: { id: ServiceId }) {
  const content = SERVICE_CONTENT[id];
  const message = WHATSAPP_MESSAGES.service(content.subject);
  return (
    <div className="min-h-screen bg-cream">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:p-4">Skip to content</a>
      <Navbar page={id} />
      <main id="main-content">
        <ServiceHero hero={content.hero} demo={content.demo} message={message} />
        <WorkList work={content.work} />
        <PriceList prices={content.prices} page={id} />
        <FirstSteps steps={content.steps} fit={content.fit} />
        <FAQ questions={content.faq} title="Before you message us" subtitle="Straight answers, prices included." message={message} />
        <Contact />
      </main>
      <Footer />
      <aside aria-label="Quick contact"><FloatingWhatsApp /></aside>
      <Analytics />
    </div>
  );
}

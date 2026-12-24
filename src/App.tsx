import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Contact from './components/Contact';
import Services from './components/Services';
import Industries from './components/Industries';
import Pricing from './components/Pricing';
import Pilot from './components/Pilot';
import WhyNexora from './components/WhyNexora';
import Showcase from './components/Showcase';
import FAQ from './components/FAQ';
import AuditForm from './components/AuditForm';
import Footer, { FloatingWhatsApp } from './components/Footer';
import { Analytics } from '@vercel/analytics/react';
import { useEffect } from 'react';

function App() {
  // Links from the industry pages (/#packages) arrive before the sections exist.
  useEffect(() => {
    if (window.location.hash) document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
  }, []);

  return (
    <div className="min-h-screen bg-cream">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:p-4">Skip to content</a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <Services />
        <Industries />
        <Showcase />
        <Pricing />
        <Pilot />
        <WhyNexora />
        <AuditForm />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <aside aria-label="Quick contact"><FloatingWhatsApp /></aside>
      <Analytics />
    </div>
  );
}

export default App;

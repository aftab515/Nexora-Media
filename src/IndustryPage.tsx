import { Analytics } from '@vercel/analytics/react';
import Navbar from './components/Navbar';
import FAQ from './components/FAQ';
import Footer, { FloatingWhatsApp } from './components/Footer';
import IndustryHero from './components/industry/IndustryHero';
import QuestionPosts from './components/industry/QuestionPosts';
import MonthPlan from './components/industry/MonthPlan';
import Promises from './components/industry/Promises';
import StartOptions from './components/industry/StartOptions';
import Inquiry from './components/industry/Inquiry';
import { INDUSTRY_CONTENT } from './lib/industries';
import { WHATSAPP_MESSAGES, type IndustryId } from './constants';

export default function IndustryPage({ id }: { id: IndustryId }) {
  const content = INDUSTRY_CONTENT[id];
  return (
    <div className="min-h-screen bg-cream">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:p-4">Skip to content</a>
      <Navbar page={id} />
      <main id="main-content">
        <IndustryHero hero={content.hero} />
        <QuestionPosts content={content.questions} />
        <MonthPlan plan={content.plan} />
        <Promises promises={content.promises} concepts={content.concepts} />
        <StartOptions start={content.start} business={content.inquiry.business} />
        <FAQ
          questions={content.faq}
          title="Before you message us"
          subtitle="The questions we would ask in your place."
          message={WHATSAPP_MESSAGES.industry(content.inquiry.business)}
        />
        <Inquiry inquiry={content.inquiry} page={id} />
      </main>
      <Footer />
      <aside aria-label="Quick contact"><FloatingWhatsApp /></aside>
      <Analytics />
    </div>
  );
}

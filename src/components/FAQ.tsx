import { MessageCircle, Plus } from 'lucide-react';
import Words from './Words';
import { whatsappLink, WHATSAPP_MESSAGES } from '../constants';

const QUESTIONS = [
  ['Does the monthly fee include advertising spend?', 'No. Meta Ads management packages cover agency services. Advertising spend is separate and paid directly to Meta. Confirm your budget and campaign scope before starting.'],
  ['What do you need from me to get started?', 'Your business goals, public social media page link (if available), brand guidelines and available content are useful. If account access is needed, use official asset permissions rather than sending passwords.'],
  ['Can you work with businesses outside Faisalabad?', 'Nexora Media serves businesses in Faisalabad and remotely. Discuss content production, approvals and any location-specific requirements before booking.'],
  ['Will you guarantee leads, sales or a particular ROAS?', 'No. Outcomes depend on the offer, market, audience, creative, budget and follow-up. We recommend agreeing on measurable goals and reviewing results regularly.'],
  ['Does the growth planner analyze my actual page?', 'No. It uses your questionnaire answers and preset recommendations. It does not connect to Meta, inspect posts or read analytics. Contact Nexora for a manual review.'],
  ['How do I request a consultation?', 'Choose a package or use the growth planner, then send an inquiry through WhatsApp. The message is prepared for you, but you decide whether to send it.'],
];

export default function FAQ({
  questions = QUESTIONS,
  title = 'Questions, answered plainly',
  subtitle = 'Pricing, access and what to expect.',
  message = WHATSAPP_MESSAGES.general,
}: {
  questions?: string[][];
  title?: string;
  subtitle?: string;
  message?: string;
}) {
  return (
    <section id="faq" className="bg-cream py-24 lg:py-32">
      <div className="shell grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 className="title"><Words text={title} /></h2>
          <p className="mt-5 text-[17px] text-forest-500">{subtitle}</p>
          <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className="btn btn-green mt-8">
            <MessageCircle size={18} aria-hidden="true" /> Ask Nexora on WhatsApp
          </a>
        </div>
        <div className="border-b border-forest-700/15">
          {questions.map(([question, answer]) => (
            <details key={question} name="faq" className="faq group border-t border-forest-700/15">
              <summary className="flex cursor-pointer items-start justify-between gap-6 py-6 font-serif text-[1.4rem] font-medium leading-snug transition-colors hover:text-gold-600">
                {question}
                <Plus size={22} aria-hidden="true" className="mt-1 shrink-0 transition-transform duration-500 ease-out group-open:rotate-[135deg]" />
              </summary>
              <p className="max-w-2xl pb-7 text-[17px] leading-relaxed text-forest-500">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Check, MessageCircle } from 'lucide-react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { whatsappLink, WHATSAPP_MESSAGES } from '../constants';

const INCLUDED = [
  'Profile review and optimisation (bio, highlights, links)',
  '8 custom branded posts and carousels',
  '2 Reels, planned around your real work',
  'Captions, hooks, hashtags and scheduled publishing',
  'WhatsApp inquiry tracking set up from day one',
  'Day-30 results report with what to keep and what to change',
];

const ASKS = [
  'Share your starting numbers (followers, inquiries, bookings) on day one',
  'Give feedback on content within 48 hours',
  'Let us publish the results as a case study, with your name or anonymised',
  'An honest review or short testimonial at the end, if you are happy',
];

const PILOT_INDUSTRIES = ['Beauty & Cosmetics', 'Dental & Aesthetic Clinics', 'Restaurants & Cafes'];

export default function Pilot() {
  return (
    <section id="pilot" className="bg-forest-700 py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          light
          eyebrow="FOUNDING CLIENT PILOT"
          title="30 Days at Half Price, in Exchange for an Honest Case Study"
          subtitle="We are opening a small number of pilot places, one per launch industry. You get our Standard Growth work at half price for the first month. We get permission to show what happened."
        />

        <Reveal delay={100}>
          <div className="mx-auto mt-12 grid max-w-5xl gap-6 lg:grid-cols-[1.1fr_1fr]">
            <article data-pilot="included" className="rounded-3xl bg-cream p-8 shadow-popular">
              <p className="text-[11px] font-bold tracking-widest2 text-sage-600">WHAT YOU GET IN 30 DAYS</p>
              <p className="mt-3 font-serif text-3xl font-bold text-forest-700">
                PKR 15,000 <span className="text-lg font-semibold text-forest-400 line-through decoration-gold-500">PKR 30,000</span>
              </p>
              <p className="mt-1 text-sm font-semibold text-forest-400">
                USD 149 <span className="font-normal">· international clients (regular USD 299)</span>
              </p>
              <ul className="mt-6 space-y-3">
                {INCLUDED.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check size={18} className="mt-0.5 shrink-0 text-sage-600" aria-hidden="true" />
                    <span className="text-[15px] font-medium leading-snug text-forest-500">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-[13px] leading-relaxed text-forest-400">
                One month, no lock-in. Ad spend, if any, is paid directly to Meta. We promise the deliverables and an
                honest report, not a number of followers or sales.
              </p>
            </article>

            <article data-pilot="asks" className="flex flex-col rounded-3xl border border-forest-500 p-8">
              <p className="text-[11px] font-bold tracking-widest2 text-gold-400">WHAT WE ASK IN RETURN</p>
              <ul className="mt-5 flex-1 space-y-3">
                {ASKS.map((item) => (
                  <li key={item} className="flex gap-3 text-[15px] leading-snug text-sage-100">
                    <span aria-hidden="true" className="text-gold-400">—</span>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm font-semibold text-cream">Open to</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {PILOT_INDUSTRIES.map((item) => (
                  <li key={item} className="rounded-full border border-forest-500 px-3 py-1 text-[13px] text-sage-100">
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href={whatsappLink(WHATSAPP_MESSAGES.pilot)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-gold-500 px-6 py-3.5 text-sm font-semibold text-forest-900 transition-colors hover:bg-gold-400"
              >
                <MessageCircle size={17} aria-hidden="true" /> Apply for a pilot place
              </a>
              <p className="mt-3 text-center text-[12px] text-sage-200">
                Clinic content follows patient consent and Meta’s health advertising rules.
              </p>
            </article>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

import { Check, MessageCircle } from 'lucide-react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import Strike from './Strike';
import { useLocalCurrency } from '../lib/currency';
import { PILOT } from '../lib/packages';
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

const PRICES = {
  PKR: { pilot: PILOT.price, regular: PILOT.regular, where: 'in Pakistan' },
  USD: { pilot: PILOT.usd, regular: PILOT.usdRegular, where: 'outside Pakistan' },
};

export default function Pilot() {
  const currency = useLocalCurrency();
  const here = PRICES[currency];
  const there = PRICES[currency === 'PKR' ? 'USD' : 'PKR'];

  return (
    <section id="pilot" className="relative isolate bg-cream py-24 text-cream lg:py-32">
      <div className="unfold absolute inset-0 -z-10 bg-forest-700" aria-hidden="true" />
      <div className="shell relative">
        <SectionHeading
          light
          title="30 days at half price, in exchange for an honest case study"
          subtitle="We are opening a small number of pilot places, one per launch industry. You get our Standard Growth work at half price for the first month. We get permission to show what happened."
        />

        <div className="mt-16 grid gap-x-16 gap-y-14 lg:grid-cols-[1.15fr_1fr]">
          <article data-pilot="included">
            <Reveal>
              <p className="font-serif text-[clamp(3.25rem,8vw,6.5rem)] font-medium leading-none tracking-[-0.03em] text-gold-400">{here.pilot}</p>
              <p className="mt-4 text-xl text-forest-100">
                <Strike color="#D3B680">{here.regular}</Strike>{' '}
                regular price
              </p>
              <p className="mt-1 text-forest-100">{there.pilot} for clients {there.where} (regular {there.regular})</p>
            </Reveal>
            <h3 className="mt-12 font-serif text-2xl font-medium">What you get in 30 days</h3>
            <ul className="mt-5">
              {INCLUDED.map((item, i) => (
                <li key={item}>
                  <Reveal delay={i * 60}>
                    <p className="flex items-start gap-3 border-t border-cream/15 py-3.5 leading-snug">
                      <Check size={18} className="mt-0.5 shrink-0 text-gold-400" aria-hidden="true" />
                      {item}
                    </p>
                  </Reveal>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[15px] leading-relaxed text-forest-100">
              One month, no lock-in. Ad spend, if any, is paid directly to Meta. We promise the deliverables and an
              honest report, not a number of followers or sales.
            </p>
          </article>

          <article data-pilot="asks" className="self-start rounded-[2rem] bg-cream p-8 text-forest-700 sm:p-10 lg:sticky lg:top-28">
            <h3 className="font-serif text-2xl font-medium">What we ask in return</h3>
            <ul className="mt-5 space-y-4">
              {ASKS.map((item) => (
                <li key={item} className="leading-snug text-forest-500">{item}</li>
              ))}
            </ul>
            <p className="mt-8 border-t border-forest-700/15 pt-6 font-semibold">Open to</p>
            <ul className="mt-2 space-y-1 text-forest-500">
              {PILOT_INDUSTRIES.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <a href={whatsappLink(WHATSAPP_MESSAGES.pilot)} target="_blank" rel="noopener noreferrer" className="btn btn-green mt-8 w-full">
              <MessageCircle size={18} aria-hidden="true" /> Apply for a pilot place
            </a>
            <p className="mt-4 text-sm leading-relaxed text-forest-500">
              Clinic content follows patient consent and Meta’s health advertising rules.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

import { MessageCircle, Sparkles, Stethoscope, UtensilsCrossed } from 'lucide-react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { whatsappLink, WHATSAPP_MESSAGES } from '../constants';

const INDUSTRIES = [
  {
    id: 'beauty',
    icon: Sparkles,
    label: 'Beauty & Cosmetics',
    cta: 'Discuss your beauty brand',
    headline: 'Products that sell on screen, not just on the shelf.',
    problems: [
      'Product photos look like everyone else’s',
      'Followers ask questions but rarely order',
      'Launches get likes, not sales',
    ],
    approach: [
      'Texture, application and routine Reels',
      'Ingredient and how-to carousels',
      'Launch and offer campaigns on Meta',
      'DM and WhatsApp order flow',
    ],
  },
  {
    id: 'clinics',
    icon: Stethoscope,
    label: 'Dental & Aesthetic Clinics',
    cta: 'Discuss your clinic',
    headline: 'Patients choose the clinic they trust first.',
    problems: [
      'Stock smiles that say nothing about your clinic',
      'Treatment questions left unanswered online',
      'Inquiries that never become appointments',
    ],
    approach: [
      'Doctor-led explainer Reels',
      'Treatment FAQ and aftercare carousels',
      'Appointment-focused WhatsApp funnels',
      'Patient content only with written consent and within Meta’s health-ad rules',
    ],
  },
  {
    id: 'restaurants',
    icon: UtensilsCrossed,
    label: 'Restaurants & Cafes',
    cta: 'Discuss your restaurant',
    headline: 'Turn scrolling into tables and orders.',
    problems: [
      'Posts that don’t bring people through the door',
      'Menu and deals hard to find',
      'Inconsistent posting between busy weeks',
    ],
    approach: [
      'Kitchen-process and plating Reels',
      'Menu, deal and new-item posts',
      'Local-radius Meta Ads',
      'Clear order and reservation calls to action',
    ],
  },
];

export default function Industries() {
  return (
    <section id="industries" className="bg-cream py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="WHO WE WORK WITH"
          title="Built Around Your Industry"
          subtitle="Different businesses win customers in different ways. We plan content and campaigns for how your customers actually decide."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {INDUSTRIES.map(({ id, icon: Icon, label, cta, headline, problems, approach }, i) => (
            <Reveal key={id} delay={i * 90}>
              <article
                data-industry={id}
                className="flex h-full flex-col rounded-3xl border border-sage-200 bg-white p-7 transition-shadow duration-300 hover:shadow-card"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-forest-700 text-cream">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <p className="mt-6 text-[11px] font-bold tracking-widest2 text-sage-600">{label.toUpperCase()}</p>
                <h3 className="mt-2 font-serif text-2xl font-semibold leading-snug text-forest-700">{headline}</h3>

                <h4 className="mt-6 text-sm font-semibold text-forest-800">Common problems</h4>
                <ul className="mt-2 space-y-1.5 text-[15px] leading-relaxed text-forest-500">
                  {problems.map((item) => (
                    <li key={item} className="flex gap-2"><span aria-hidden="true" className="text-gold-500">—</span>{item}</li>
                  ))}
                </ul>

                <h4 className="mt-5 text-sm font-semibold text-forest-800">What we build</h4>
                <ul className="mt-2 flex-1 space-y-1.5 text-[15px] leading-relaxed text-forest-500">
                  {approach.map((item) => (
                    <li key={item} className="flex gap-2"><span aria-hidden="true" className="text-sage-600">✓</span>{item}</li>
                  ))}
                </ul>

                <a
                  href={whatsappLink(WHATSAPP_MESSAGES.industry(label))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex items-center justify-center gap-2 self-start rounded-full bg-forest-700 px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-forest-600"
                >
                  <MessageCircle size={17} aria-hidden="true" /> {cta}
                </a>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="mx-auto mt-10 max-w-2xl text-center text-[15px] leading-relaxed text-forest-500">
            Also working with salons, jewellery and fashion brands, real estate, consultants and e-commerce,
            in Pakistan and internationally.{' '}
            <a
              href={whatsappLink(WHATSAPP_MESSAGES.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-sage-600 underline hover:text-forest-700"
            >
              Ask about your industry
            </a>
            .
          </p>
        </Reveal>
      </div>
    </section>
  );
}

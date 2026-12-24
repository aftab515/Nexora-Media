import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Plus } from 'lucide-react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { whatsappLink, INDUSTRY_PAGES, WHATSAPP_MESSAGES } from '../constants';

const INDUSTRIES = [
  {
    id: 'beauty',
    photo: '/photos/skincare.webp',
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
    photo: '/photos/clinic.webp',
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
    photo: '/photos/table.webp',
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
  const [active, setActive] = useState(0);

  return (
    <section id="industries" className="relative isolate bg-linen py-24 text-cream lg:py-32">
      <div className="unfold absolute inset-0 -z-10 bg-forest-800" aria-hidden="true" />
      <div className="shell">
        <SectionHeading
          light
          title="Built around how your customers decide"
          subtitle="Different businesses win customers in different ways. We plan content and campaigns for yours."
        />

        {/* Side by side on desktop: the open panel takes the space. Stacked and fully open on phones. */}
        <Reveal delay={100}>
          <div className="mt-14 flex flex-col gap-4 lg:h-[640px] lg:flex-row">
            {INDUSTRIES.map(({ id, photo, label, cta, headline, problems, approach }, i) => {
              const isOpen = i === active;
              return (
                <article
                  key={id}
                  data-industry={id}
                  className="group relative overflow-hidden rounded-[2rem] bg-forest-900 transition-[flex-grow] duration-700 ease-out lg:min-w-0 lg:basis-0"
                  style={{ flexGrow: isOpen ? 3 : 1 }}
                >
                  <img
                    src={photo}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className={`absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-out ${isOpen ? '' : 'lg:scale-110 lg:group-hover:scale-100'}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-900 via-forest-900/85 via-60% to-transparent" />

                  <div className={`relative p-6 pt-52 transition-opacity duration-500 sm:p-9 sm:pt-64 lg:absolute lg:bottom-0 lg:left-0 lg:w-[540px] lg:pt-9 ${isOpen ? 'lg:delay-200' : 'lg:invisible lg:opacity-0'}`}>
                    <p className="font-semibold text-gold-400">{label}</p>
                    <h3 className="mt-2 font-serif text-3xl font-medium leading-[1.08] sm:text-4xl">{headline}</h3>
                    <div className="mt-6 grid gap-6 text-[15px] leading-snug sm:grid-cols-2">
                      <div>
                        <h4 className="font-semibold">Common problems</h4>
                        <ul className="mt-3 space-y-2 text-forest-100">
                          {problems.map((item) => <li key={item}>{item}</li>)}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold">What we build</h4>
                        <ul className="mt-3 space-y-2 text-forest-100">
                          {approach.map((item) => (
                            <li key={item} className="flex gap-2"><Check size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-gold-400" />{item}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                      <a href={whatsappLink(WHATSAPP_MESSAGES.industry(label))} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
                        {cta} <ArrowUpRight size={17} className="btn-arrow" aria-hidden="true" />
                      </a>
                      <a href={INDUSTRY_PAGES.find((page) => page.id === id)?.href} aria-label={`See how it works: ${label}`} className="group/more inline-flex min-h-[44px] items-center gap-2 font-semibold underline decoration-gold-500 decoration-2 underline-offset-[6px]">
                        See how it works <ArrowRight size={17} className="transition-transform duration-300 group-hover/more:translate-x-1" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-label={`Show ${label}`}
                    className={`absolute inset-0 hidden items-end justify-between gap-3 p-6 text-left font-serif text-2xl font-medium leading-tight transition-opacity duration-500 focus-visible:-outline-offset-4 ${isOpen ? '' : 'lg:flex'}`}
                  >
                    {label}
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold-400 text-forest-900 transition-transform duration-500 ease-out group-hover:rotate-90"><Plus size={20} aria-hidden="true" /></span>
                  </button>
                </article>
              );
            })}
          </div>
        </Reveal>

        <p className="mt-10 max-w-2xl leading-relaxed text-forest-100">
          Also working with salons, jewellery and fashion brands, real estate, consultants and e-commerce, in Pakistan
          and internationally.{' '}
          <a href={whatsappLink(WHATSAPP_MESSAGES.general)} target="_blank" rel="noopener noreferrer" className="font-semibold text-gold-400 underline underline-offset-4 hover:text-cream">
            Ask about your industry
          </a>
        </p>
      </div>
    </section>
  );
}

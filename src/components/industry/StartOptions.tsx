import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Reveal from '../Reveal';
import SectionHeading from '../SectionHeading';
import { whatsappLink, WHATSAPP_MESSAGES } from '../../constants';
import { useLocalCurrency } from '../../lib/currency';
import { findPackage, PILOT } from '../../lib/packages';
import type { IndustryContent } from '../../lib/industries';

export default function StartOptions({ start, business }: { start: IndustryContent['start']; business: string }) {
  const rupees = useLocalCurrency() === 'PKR';
  const growth = findPackage('Standard Growth');
  const ads = findPackage('Campaign Essentials');
  const pick = (pkr: string, usd: string) => (rupees ? [pkr, usd] : [usd, pkr]).map((price) => price.replace(' / Mo', ''));

  const options = [
    {
      name: 'Founding Client Pilot',
      prices: pick(PILOT.price, PILOT.usd),
      per: 'for 30 days',
      text: '8 posts and 2 Reels at half the Standard Growth price, in exchange for an honest case study. One place for each launch industry.',
      href: whatsappLink(`${WHATSAPP_MESSAGES.pilot}${business}`),
      cta: 'Ask if the place is open',
    },
    {
      name: growth.name,
      prices: pick(growth.price, growth.usd),
      per: 'a month',
      text: 'The month above: 14 posts, 2 Reels, profile optimization and scheduling.',
      href: whatsappLink(WHATSAPP_MESSAGES.package(growth.name, `${growth.price} / ${growth.usd}`)),
      cta: 'Ask about Standard Growth',
    },
    {
      name: `Meta Ads: ${ads.name}`,
      prices: pick(ads.price, ads.usd),
      per: 'a month',
      text: `${start.ads} Up to 2 campaigns. Ad spend is separate and paid directly to Meta.`,
      href: whatsappLink(WHATSAPP_MESSAGES.package(ads.name, `${ads.price} / ${ads.usd}`)),
      cta: 'Ask about ads',
    },
  ];

  return (
    <section id="start" className="relative isolate bg-linen py-24 text-cream lg:py-32">
      <div className="unfold absolute inset-0 -z-10 bg-forest-700" aria-hidden="true" />
      <div className="shell">
        <SectionHeading light title={start.title} subtitle="The same prices as our main packages. We confirm the scope with you before anything is booked." />
        <ul className="mt-14 border-b border-cream/20">
          {options.map(({ name, prices, per, text, href, cta }, i) => (
            <li key={name}>
              <Reveal delay={i * 80}>
                <div className="grid gap-x-10 gap-y-5 border-t border-cream/20 py-9 lg:grid-cols-[1.1fr_1.2fr_290px] lg:items-center">
                  <div>
                    <h3 className="font-semibold text-gold-400">{name}</h3>
                    <p className="mt-1 font-serif text-[2.5rem] font-medium leading-tight tracking-tight sm:text-5xl">
                      {prices[0]} <span className="font-sans text-base tracking-normal text-forest-100">{per}</span>
                    </p>
                    <p className="mt-1 text-[15px] text-forest-100">{prices[1]} for clients {rupees ? 'outside Pakistan' : 'in Pakistan'}</p>
                  </div>
                  <p className="max-w-md leading-relaxed text-forest-100">{text}</p>
                  <a href={href} target="_blank" rel="noopener noreferrer" className={`btn w-fit ${i === 0 ? 'btn-gold' : 'btn-line'}`}>
                    {cta} <ArrowUpRight size={17} className="btn-arrow" aria-hidden="true" />
                  </a>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
        <a href="/#packages" className="group mt-9 inline-flex min-h-[44px] items-center gap-2 font-semibold underline decoration-gold-500 decoration-2 underline-offset-[6px]">
          Compare all packages <ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

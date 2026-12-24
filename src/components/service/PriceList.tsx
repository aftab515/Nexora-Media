import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Reveal from '../Reveal';
import SectionHeading from '../SectionHeading';
import { SERVICE_PAGES, whatsappLink, WHATSAPP_MESSAGES, type ServiceId } from '../../constants';
import { useLocalCurrency } from '../../lib/currency';
import { CATALOGS } from '../../lib/packages';
import type { ServiceContent } from '../../lib/services';

const PAGE_OF: Record<string, ServiceId> = { smm: 'management', reels: 'reels', ads: 'ads' };

export default function PriceList({ prices, page }: { prices: ServiceContent['prices']; page: ServiceId }) {
  const rupees = useLocalCurrency() === 'PKR';
  const catalogs = CATALOGS.filter(({ id }) => prices.catalogs.includes(id));

  return (
    <section id="prices" className="relative isolate bg-cream py-24 text-cream lg:py-32">
      <div className="unfold absolute inset-0 -z-10 bg-forest-700" aria-hidden="true" />
      <div className="shell">
        <SectionHeading light title={prices.title} subtitle={prices.subtitle} />
        {catalogs.map((catalog) => {
          const more = SERVICE_PAGES.find(({ id }) => id === PAGE_OF[catalog.id])!;
          const Name = catalogs.length > 1 ? 'h4' : 'h3';
          return (
            <div key={catalog.id} className="mt-14">
              {catalogs.length > 1 && (
                <div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
                  <h3 className="font-serif text-3xl font-medium">{catalog.tab}</h3>
                  {more.id !== page && (
                    <a href={more.href} className="group inline-flex min-h-[44px] items-center gap-2 font-semibold underline decoration-gold-500 decoration-2 underline-offset-[6px]">
                      More about {more.label} <ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}
              <ul className="border-b border-cream/20">
                {catalog.packages.map(({ name, price, usd, features, note }, i) => {
                  const [main, other] = (rupees ? [price, usd] : [usd, price]).map((value) => value.replace(' / Mo', ''));
                  return (
                    <li key={name} data-package={name}>
                      <Reveal delay={i * 80}>
                        <div className="grid gap-x-10 gap-y-5 border-t border-cream/20 py-9 lg:grid-cols-[1.1fr_1.2fr_auto] lg:items-center">
                          <div>
                            <Name className="font-semibold text-gold-400">{name}</Name>
                            <p className="mt-1 font-serif text-[2.5rem] font-medium leading-tight tracking-tight">
                              {main} <span className="font-sans text-base tracking-normal text-forest-100">a month</span>
                            </p>
                            <p className="mt-1 text-[15px] text-forest-100">{other} for clients {rupees ? 'outside Pakistan' : 'in Pakistan'}</p>
                          </div>
                          <div className="max-w-md leading-relaxed text-forest-100">
                            <ul>{features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
                            {note && <p className="mt-2 text-[15px]">{note}</p>}
                          </div>
                          <a href={whatsappLink(WHATSAPP_MESSAGES.package(name, `${price} / ${usd}`))} target="_blank" rel="noopener noreferrer" aria-label={`Ask about ${name} on WhatsApp`} className="btn btn-line w-fit">
                            Ask about it <ArrowUpRight size={17} className="btn-arrow" aria-hidden="true" />
                          </a>
                        </div>
                      </Reveal>
                    </li>
                  );
                })}
              </ul>
              {catalog.banner && <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-forest-100">{catalog.banner}</p>}
            </div>
          );
        })}
      </div>
    </section>
  );
}

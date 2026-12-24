import type { CSSProperties } from 'react';
import { ArrowRight } from 'lucide-react';
import ServiceDemo from '../ServiceDemo';
import Words from '../Words';
import type { ServiceContent } from '../../lib/services';
import { whatsappLink } from '../../constants';

export default function ServiceHero({ hero, demo, message }: { hero: ServiceContent['hero']; demo: number; message: string }) {
  return (
    <section className="relative overflow-hidden bg-forest-800 text-cream">
      <div className="recede">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_70%_at_75%_45%,#2A4A3B_0%,transparent_70%)]" aria-hidden="true" />
        <div className="shell relative grid items-center gap-x-16 gap-y-14 pb-24 pt-32 lg:min-h-[max(100svh,780px)] lg:grid-cols-[1.25fr_1fr] lg:pt-32">
          <div className="relative z-10">
            <h1 className="font-serif text-[clamp(2.5rem,4.8vw,4.4rem)] font-medium leading-[1.04]">
              <Words now text={hero.title} />
            </h1>
            <p className="rise mt-7 max-w-xl text-lg leading-relaxed text-forest-100" style={{ '--d': '0.1s' } as CSSProperties}>
              {hero.intro}
            </p>
            <div className="rise mt-9 flex flex-wrap gap-3" style={{ '--d': '0.25s' } as CSSProperties}>
              <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
                {hero.cta}
                <ArrowRight size={17} className="btn-arrow" aria-hidden="true" />
              </a>
              <a href="#prices" className="btn btn-line">See the prices</a>
            </div>
          </div>
          <div className="h-[460px] rounded-[2rem] shadow-popular ring-1 ring-cream/15 sm:h-[560px]">
            <ServiceDemo index={demo} />
          </div>
        </div>
      </div>
    </section>
  );
}

import type { CSSProperties } from 'react';
import { ArrowRight } from 'lucide-react';
import Words from '../Words';
import type { IndustryContent } from '../../lib/industries';
import { scrollToId } from '../../constants';

/** Where each customer question sits on the photo. */
const SPOTS = ['left-[-2%] top-[10%] sm:left-[-8%]', 'right-[-2%] top-[60%] sm:right-[-5%]', 'left-[4%] bottom-[9%] sm:left-[-5%]'];

export default function IndustryHero({ hero }: { hero: IndustryContent['hero'] }) {
  return (
    <section className="relative overflow-hidden bg-forest-800 text-cream">
      <div className="recede">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_70%_at_75%_45%,#2A4A3B_0%,transparent_70%)]" aria-hidden="true" />
        <div className="shell relative grid items-center gap-x-20 gap-y-14 pb-24 pt-32 lg:min-h-[max(100svh,780px)] lg:grid-cols-[1.25fr_1fr] lg:pb-24 lg:pt-32">
          <div className="relative z-10">
            <h1 className="font-serif text-[clamp(2.6rem,5vw,4.6rem)] font-medium leading-[1.04]">
              <Words now text={hero.title} />
            </h1>
            <p className="rise mt-7 max-w-xl text-lg leading-relaxed text-forest-100" style={{ '--d': '0.1s' } as CSSProperties}>
              {hero.intro}
            </p>
            <div className="rise mt-9 flex flex-wrap gap-3" style={{ '--d': '0.25s' } as CSSProperties}>
              <button type="button" onClick={() => scrollToId('contact')} className="btn btn-gold">
                {hero.cta}
                <ArrowRight size={17} className="btn-arrow" aria-hidden="true" />
              </button>
              <button type="button" onClick={() => scrollToId('month')} className="btn btn-line">
                See a sample month
              </button>
            </div>
          </div>
          <div className="relative mx-auto w-[88%] max-w-[460px] lg:w-full">
            <div className="fade aspect-[4/5] overflow-hidden rounded-[2rem]" style={{ '--d': '0.15s' } as CSSProperties}>
              <img src={hero.photo} alt={hero.alt} width={1000} height={1250} decoding="async" className="settle h-full w-full object-cover" />
            </div>
            <ul aria-label="What customers ask">
              {hero.bubbles.map((text, i) => (
                <li
                  key={text}
                  className={`pop absolute rounded-[1.4rem] bg-cream px-5 py-3 font-medium text-forest-800 shadow-popular ${i === 1 ? 'rounded-br-md' : 'rounded-bl-md'} ${SPOTS[i]}`}
                  style={{ '--d': `${0.9 + i * 0.45}s` } as CSSProperties}
                >
                  {text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

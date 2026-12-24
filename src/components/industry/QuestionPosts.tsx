import { useState, type CSSProperties } from 'react';
import { ArrowRight, Play } from 'lucide-react';
import Reveal from '../Reveal';
import SectionHeading from '../SectionHeading';
import type { IndustryContent } from '../../lib/industries';

/** Pick a customer's question, see the sample post that answers it. */
export default function QuestionPosts({ content }: { content: IndustryContent['questions'] }) {
  const [active, setActive] = useState(0);
  const { ask, format, headline, line, why, photo } = content.items[active];

  return (
    <section id="questions" className="bg-linen py-24 lg:py-32">
      <div className="shell">
        <SectionHeading title={content.title} subtitle={content.subtitle} />
        <Reveal delay={100}>
          <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-[1fr_minmax(0,430px)] lg:gap-20">
            <div>
              <div role="group" aria-label="Customer questions" className="grid gap-2.5 min-[420px]:grid-cols-2 lg:grid-cols-1 lg:gap-0 lg:border-b lg:border-forest-700/15">
                {content.items.map((item, i) => (
                  <button
                    key={item.ask}
                    type="button"
                    aria-pressed={i === active}
                    onClick={() => setActive(i)}
                    className={`group flex min-h-[52px] items-center justify-between gap-4 rounded-2xl px-5 py-3 text-left font-medium transition-[color,background-color,padding] duration-500 ease-out lg:rounded-none lg:border-t lg:border-forest-700/15 lg:bg-transparent lg:px-0 lg:py-7 lg:font-serif lg:text-[2.4rem] lg:leading-tight ${
                      i === active ? 'bg-forest-700 text-cream lg:pl-6 lg:text-forest-700' : 'bg-cream text-forest-700 lg:text-forest-400 lg:hover:pl-3 lg:hover:text-forest-700'
                    }`}
                  >
                    {item.ask}
                    <ArrowRight aria-hidden="true" size={28} className={`hidden shrink-0 text-gold-600 transition-[opacity,transform] duration-500 ease-out lg:block ${i === active ? '' : '-translate-x-4 opacity-0'}`} />
                  </button>
                ))}
              </div>
              <p key={ask} aria-live="polite" className="rise mt-8 max-w-lg text-[17px] leading-relaxed">{why}</p>
            </div>

            <figure aria-live="polite">
              <div key={ask} data-sample-post="" className="fade relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-forest-800 text-cream shadow-popular">
                <img src={photo} alt="" width={900} height={1125} loading="lazy" decoding="async" className="settle h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-900 via-forest-900/70 via-35% to-transparent to-75%" aria-hidden="true" />
                <p className="absolute right-5 top-5 flex items-center gap-1.5 rounded-full bg-cream px-4 py-1.5 text-sm font-semibold text-forest-800">
                  {format === 'Reel' && <Play size={13} fill="currentColor" aria-hidden="true" />}
                  {format}
                </p>
                <div className="absolute inset-x-7 bottom-8 sm:inset-x-9 sm:bottom-10">
                  <p className="rise font-serif text-[2.1rem] font-medium leading-[1.05] tracking-[-0.02em] sm:text-[2.6rem]">{headline}</p>
                  <p className="rise mt-3 text-forest-100" style={{ '--d': '0.12s' } as CSSProperties}>{line}</p>
                </div>
              </div>
              <figcaption className="mt-5 text-sm text-forest-500">Sample made with stock photography, not client work.</figcaption>
            </figure>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

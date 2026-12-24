import { Play } from 'lucide-react';
import Reveal from '../Reveal';
import SectionHeading from '../SectionHeading';
import type { IndustryContent } from '../../lib/industries';

/** A month of Standard Growth: every post and Reel by name. */
export default function MonthPlan({ plan }: { plan: IndustryContent['plan'] }) {
  return (
    <section id="month" className="bg-cream py-24 lg:py-32">
      <div className="shell">
        <SectionHeading title={plan.title} subtitle="14 posts and 2 Reels, the content in our Standard Growth package." />
        <div className="mt-14 grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {plan.weeks.map(({ theme, items }, week) => (
            <Reveal key={theme} delay={week * 90}>
              <article data-week={week + 1}>
                <p className="text-[15px] text-forest-500">Week {week + 1}</p>
                <h3 className="mt-1 font-serif text-[1.65rem] font-medium leading-tight">{theme}</h3>
                <ul className="mt-6 space-y-2.5">
                  {items.map(({ format, title }) => (
                    <li
                      key={title}
                      data-format={format}
                      className={`flex min-h-[76px] items-center gap-3 rounded-2xl px-5 py-3.5 leading-snug ${format === 'Reel' ? 'bg-forest-700 text-cream' : 'bg-linen'}`}
                    >
                      {format === 'Reel' && (
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold-400 text-forest-900">
                          <Play size={14} fill="currentColor" aria-hidden="true" />
                          <span className="sr-only">Reel: </span>
                        </span>
                      )}
                      {title}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="mt-10 max-w-2xl leading-relaxed text-forest-500">{plan.note}</p>
      </div>
    </section>
  );
}

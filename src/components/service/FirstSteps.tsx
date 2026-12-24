import { ArrowRight, Check, X } from 'lucide-react';
import Reveal from '../Reveal';
import SectionHeading from '../SectionHeading';
import { INDUSTRY_PAGES } from '../../constants';
import type { ServiceContent } from '../../lib/services';

export default function FirstSteps({ steps, fit }: Pick<ServiceContent, 'steps' | 'fit'>) {
  return (
    <section id="steps" className="bg-linen py-24 lg:py-32">
      <div className="shell">
        <SectionHeading title={steps.title} />
        <ol className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.items.map(({ title, text }, i) => (
            <li key={title}>
              <Reveal delay={i * 80}>
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-forest-700 font-serif text-lg text-cream" aria-hidden="true">{i + 1}</span>
                <h3 className="mt-5 font-serif text-[1.65rem] font-medium leading-tight">{title}</h3>
                <p className="mt-3 leading-relaxed text-forest-500">{text}</p>
              </Reveal>
            </li>
          ))}
        </ol>

        <div className="mt-24 rounded-[2rem] bg-cream p-7 sm:p-12">
          <h2 className="font-serif text-3xl font-medium leading-tight sm:text-[2.75rem]">{fit.title}</h2>
          <div className="mt-9 grid gap-x-16 gap-y-10 lg:grid-cols-2">
            {[
              { heading: 'A good match if', items: fit.yes, Icon: Check },
              { heading: 'Not a match if', items: fit.no, Icon: X },
            ].map(({ heading, items, Icon }) => (
              <div key={heading}>
                <h3 className="font-semibold">{heading}</h3>
                <ul className="mt-4 space-y-3.5 text-[17px] leading-relaxed text-forest-500">
                  {items.map((item) => (
                    <li key={item} className="flex gap-3"><Icon size={18} aria-hidden="true" className="mt-1.5 shrink-0 text-gold-600" />{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <nav aria-label="Industries" className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3">
          <p className="text-forest-500">See a sample month for</p>
          {INDUSTRY_PAGES.map(({ id, label, href }) => (
            <a key={id} href={href} className="group inline-flex min-h-[44px] items-center gap-2 font-serif text-xl underline decoration-gold-500 underline-offset-[6px]">
              {label} <ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}

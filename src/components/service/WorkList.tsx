import Reveal from '../Reveal';
import SectionHeading from '../SectionHeading';
import type { ServiceContent } from '../../lib/services';

export default function WorkList({ work }: { work: ServiceContent['work'] }) {
  return (
    <section id="work" className="bg-cream py-24 lg:py-32">
      <div className="shell">
        <SectionHeading title={work.title} subtitle={work.subtitle} />
        <ul className="mt-14 border-b border-forest-700/15 lg:mt-20">
          {work.items.map(({ title, text }, i) => (
            <li key={title}>
              <Reveal delay={i * 60}>
                <div className="grid gap-x-12 gap-y-2 border-t border-forest-700/15 py-7 lg:grid-cols-[1.25fr_1fr] lg:py-9">
                  <h3 className="font-serif text-2xl font-medium leading-tight sm:text-3xl">{title}</h3>
                  <p className="max-w-xl text-[17px] leading-relaxed text-forest-500">{text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

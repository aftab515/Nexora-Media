import BeforeAfter from '../BeforeAfter';
import Reveal from '../Reveal';
import Words from '../Words';
import type { IndustryContent } from '../../lib/industries';

export default function Promises({ promises, concepts }: Pick<IndustryContent, 'promises' | 'concepts'>) {
  return (
    <section id="standards" className="bg-linen py-24 lg:py-32">
      <div className="shell grid items-center gap-x-20 gap-y-16 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <h2 className="title"><Words text={promises.title} /></h2>
          <dl className="mt-10 border-b border-forest-700/15">
            {promises.items.map(({ title, text }, i) => (
              <Reveal key={title} delay={i * 70}>
                <div className="grid gap-x-8 gap-y-1.5 border-t border-forest-700/15 py-5 sm:grid-cols-[1fr_1.7fr]">
                  <dt className="font-serif text-xl font-medium leading-snug">{title}</dt>
                  <dd className="leading-relaxed text-forest-500">{text}</dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </div>
        {concepts.length === 0 ? (
          <div className="mx-auto w-full max-w-[460px]"><BeforeAfter /></div>
        ) : (
          <figure>
            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              {concepts.map(({ image, name }, i) => (
                <Reveal key={name} wipe delay={i * 130} className={i === 1 ? 'mt-14' : ''}>
                  <div className="wipe overflow-hidden rounded-3xl">
                    <img src={image} alt={`Concept artwork for ${name}`} width={960} height={1200} loading="lazy" decoding="async" className="aspect-[4/5] w-full object-cover" />
                  </div>
                </Reveal>
              ))}
            </div>
            <figcaption className="mt-6 text-[15px] leading-relaxed text-forest-500">
              Creative directions for {concepts.map(({ name }) => name).join(' and ')}, fictional brands we made up. Not client projects.
            </figcaption>
          </figure>
        )}
      </div>
    </section>
  );
}

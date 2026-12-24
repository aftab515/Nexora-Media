import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import ServiceDemo from './ServiceDemo';
import { scrollToId } from '../constants';
import { useInView } from '../lib/motion';

const SERVICES = [
  {
    title: 'Reels Production',
    href: '/reels-production',
    description:
      'High-retention vertical videos with scriptwriting, strong 3-second hooks, voiceover sync, and dynamic captions.',
  },
  {
    title: 'Meta Ads Management',
    href: '/meta-ads-management',
    description:
      'Targeted Facebook and Instagram campaigns with audience research, A/B split testing, and retargeting funnels.',
  },
  {
    title: 'Social Media Management',
    href: '/social-media-management',
    description:
      'Custom branded posters, full profile optimization, niche hashtags, and end-to-end scheduled publishing.',
  },
  {
    title: 'Brand Strategy & Growth',
    description:
      'Full-funnel positioning built to turn passive profile visitors into qualified WhatsApp and DM inquiries.',
  },
];

const MORE = 'group inline-flex min-h-[44px] items-center gap-2 font-semibold text-forest-700 underline decoration-gold-500 decoration-2 underline-offset-[6px]';
const MORE_ARROW = 'transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5';

/** On small screens each service carries its own demo, started when it scrolls into view. */
function InlineDemo({ index }: { index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -20% 0px' });
  return <div ref={ref} className="mb-7 h-[440px] rounded-[2rem] bg-forest-700 sm:h-[540px] lg:hidden">{inView && <ServiceDemo index={index} />}</div>;
}

export default function Services() {
  const items = useRef<(HTMLElement | null)[]>([]);
  const stage = useRef<HTMLDivElement>(null);
  const stageSeen = useInView(stage, { once: true, margin: '0px 0px -30% 0px' });
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(items.current.indexOf(entry.target as HTMLElement));
      }),
      { rootMargin: '-50% 0px -50% 0px' }
    );
    items.current.forEach((item) => item && observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" className="bg-linen py-24 lg:py-32">
      <div className="shell">
        <SectionHeading
          title="Four services, one question: does it bring you customers?"
          subtitle="Every deliverable is planned around moving your brand closer to sales and authority."
        />
        <div className="mt-16 grid gap-16 lg:mt-8 lg:grid-cols-[1fr_1.15fr]">
          <div className="space-y-20 lg:space-y-0">
            {SERVICES.map(({ title, description, href }, i) => (
              <article
                key={title}
                ref={(node) => { items.current[i] = node; }}
                className={`transition-opacity duration-500 lg:flex lg:min-h-[72vh] lg:flex-col lg:justify-center ${active === i ? '' : 'lg:opacity-75'}`}
              >
                <InlineDemo index={i} />
                <Reveal>
                  <h3 className="font-serif text-3xl font-medium leading-tight sm:text-[2.6rem]">{title}</h3>
                  <p className="mt-4 max-w-md text-[17px] leading-relaxed text-forest-700">{description}</p>
                  <div className="mt-6 flex flex-wrap gap-x-7 gap-y-1">
                    {href && (
                      <a href={href} aria-label={`What is included: ${title}`} className={MORE}>
                        What is included
                        <ArrowUpRight size={17} aria-hidden="true" className={MORE_ARROW} />
                      </a>
                    )}
                    <button type="button" onClick={() => scrollToId('packages')} className={MORE}>
                      View packages
                      {!href && <ArrowUpRight size={17} aria-hidden="true" className={MORE_ARROW} />}
                    </button>
                  </div>
                </Reveal>
              </article>
            ))}
          </div>
          <div className="hidden lg:block">
            <div ref={stage} className="sticky top-[calc(50vh-min(36vh,300px)+30px)] h-[min(72vh,600px)] rounded-[2rem] bg-forest-700">
              {stageSeen && <div key={active} className="fade h-full"><ServiceDemo index={active} /></div>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

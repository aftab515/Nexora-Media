import { useCallback, useRef, useState } from 'react';
import BeforeAfter from './BeforeAfter';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import Strike from './Strike';
import { useScrollProgress } from '../lib/motion';

const STEPS = [
  {
    title: 'Free audit and research',
    description:
      'We review your page, niche, and competitors to find exactly where attention is leaking away from your brand.',
  },
  {
    title: 'Content and funnel build',
    description:
      'Hook-driven scripts, cohesive luxury branding, and data-backed Meta funnels are built around your offer.',
  },
  {
    title: 'Publish, test and scale',
    description:
      'We publish, track, and optimize weekly, turning digital attention into qualified WhatsApp and DM inquiries.',
  },
];

const SWAPS = [
  ['Basic templates', 'Cohesive luxury branding'],
  ['Random posting', 'Hook-driven scripts'],
  ['Unmeasured boosting', 'Data-backed Meta funnels'],
];

const CURVE = 'M0 200 C 260 200, 500 70, 1040 20';

// Each step's dot on that curve, as a share of the drawing's width and height.
const DOTS = [
  { x: 4, y: 82.9 },
  { x: 40, y: 55.2 },
  { x: 76, y: 23.4 },
];

export default function WhyNexora() {
  const path = useRef<HTMLDivElement>(null);
  const [drawn, setDrawn] = useState(0);
  useScrollProgress(path, useCallback((p: number) => setDrawn(p), []), 0.8, 0.75);

  return (
    <section id="system" className="overflow-hidden bg-cream py-24 lg:py-32">
      <div className="shell">
        <SectionHeading
          title="A structured approach to growth"
          subtitle="A clear process connects brand positioning, content and campaign measurement. Without defined goals, it is harder to evaluate performance."
        />

        <div ref={path} className="relative mt-16">
          {/* The logo's swoosh, drawn as you scroll. A straight line on phones. */}
          <div className="relative hidden h-[240px] lg:block" aria-hidden="true">
            <svg viewBox="0 0 1000 240" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
              <path d={CURVE} fill="none" stroke="#1F3A2E" strokeOpacity="0.15" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            </svg>
            <svg viewBox="0 0 1000 240" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible" style={{ clipPath: `inset(-20px ${100 - drawn * 105}% -20px -20px)` }}>
              <path d={CURVE} fill="none" stroke="#B8975A" strokeWidth="4" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            </svg>
            {DOTS.map((dot) => (
              <span
                key={dot.x}
                className={`absolute h-7 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-cream transition-[background-color,scale] duration-500 ease-out ${drawn * 105 >= dot.x ? 'scale-125 bg-gold-500' : 'bg-forest-100'}`}
                style={{ left: `${dot.x}%`, top: `${dot.y}%` }}
              />
            ))}
          </div>
          <div className="absolute bottom-2 left-[11px] top-2 w-0.5 bg-forest-700/15 lg:hidden" aria-hidden="true">
            <div className="h-full origin-top bg-gold-500" style={{ transform: `scaleY(${drawn})` }} />
          </div>
          <ol className="grid gap-12 lg:grid-cols-[36fr_36fr_28fr] lg:gap-0">
            {STEPS.map(({ title, description }, i) => (
              <li key={title} className={`relative pl-12 transition-opacity duration-700 lg:pl-10 lg:pr-10 ${drawn * 105 >= DOTS[i].x ? '' : 'opacity-40'}`}>
                <span aria-hidden="true" className={`absolute left-0 top-1.5 h-6 w-6 rounded-full border-4 border-cream transition-colors duration-500 lg:hidden ${drawn * 105 >= DOTS[i].x ? 'bg-gold-500' : 'bg-forest-100'}`} />
                <h3 className="font-serif text-[1.7rem] font-medium leading-tight"><span className="sr-only">Step {i + 1}: </span>{title}</h3>
                <p className="mt-3 leading-relaxed text-forest-500">{description}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-28 grid items-center gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.15fr]">
          <Reveal>
            <BeforeAfter />
          </Reveal>
          <div>
            <h3 className="font-serif text-3xl font-medium leading-tight sm:text-[2.75rem]">What we replace, and what with</h3>
            <ul className="mt-8 border-b border-forest-700/15">
              {SWAPS.map(([before, after], i) => (
                <li key={before}>
                  <Reveal delay={i * 140}>
                    <div className="border-t border-forest-700/15 py-6">
                      <p className="text-lg text-forest-500">
                        <span className="sr-only">Unplanned marketing: </span>
                        <Strike delay={0.5 + i * 0.2}>{before}</Strike>
                      </p>
                      <p className="mt-1.5 font-serif text-3xl font-medium leading-tight sm:text-4xl">
                        <span className="sr-only">With Nexora: </span>{after}
                      </p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

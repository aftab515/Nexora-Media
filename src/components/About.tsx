import { useCallback, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import Reveal from './Reveal';
import { useScrollProgress } from '../lib/motion';
import { whatsappLink, WHATSAPP_MESSAGES } from '../constants';

const STATEMENT =
  'Nexora Media works with businesses that want clearer brand communication and a more structured approach to social media.'.split(' ');

const PRINCIPLES = [
  { title: 'Strategy before posting', description: 'Start with a clear business goal, audience and message.' },
  { title: 'Consistent creative', description: 'Build recognizable visuals and content that fit your brand.' },
  { title: 'Transparent collaboration', description: 'Agree on deliverables, access and expectations before work begins.' },
];

export default function About() {
  const statement = useRef<HTMLParagraphElement>(null);
  const [inked, setInked] = useState(0);
  useScrollProgress(statement, useCallback((p: number) => setInked(Math.round(p * STATEMENT.length)), []));

  return (
    <section id="about" className="relative z-10 -mt-10 rounded-t-[2.5rem] bg-cream py-24 lg:py-36">
      <div className="shell">
        <h2 className="sr-only">About Nexora Media</h2>
        {/* The sentence inks in as you scroll through it. */}
        <p ref={statement} className="max-w-5xl font-serif text-[2rem] font-medium leading-[1.16] tracking-[-0.02em] sm:text-5xl lg:text-[4rem]">
          {STATEMENT.map((word, i) => (
            <span key={i} className={`transition-colors duration-500 ${i < inked ? 'text-forest-700' : 'text-forest-700/25'}`}>{word} </span>
          ))}
        </p>

        <div className="mt-20 grid gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <p className="text-[17px] leading-relaxed text-forest-500">
              The practice is independently operated from Faisalabad, so project requirements and approvals can be
              discussed directly without unnecessary handoffs. Services range from branded posts and short-form video
              concepts to social media management and Meta Ads. Every engagement should begin with a defined scope,
              realistic goals and a clear approval process.
            </p>
            <a href={whatsappLink(WHATSAPP_MESSAGES.general)} target="_blank" rel="noopener noreferrer" className="btn btn-green mt-8">
              Discuss your project <ArrowUpRight size={17} className="btn-arrow" aria-hidden="true" />
            </a>
          </Reveal>
          <ul>
            {PRINCIPLES.map(({ title, description }, i) => (
              <li key={title}>
                <Reveal delay={i * 90}>
                  <div className="group grid gap-x-8 gap-y-2 border-t border-forest-700/20 py-7 sm:grid-cols-2">
                    <h3 className="font-serif text-2xl font-medium leading-tight transition-transform duration-500 ease-out group-hover:translate-x-2">{title}</h3>
                    <p className="leading-relaxed text-forest-500">{description}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

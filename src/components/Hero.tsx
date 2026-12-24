import { ArrowRight } from 'lucide-react';
import Orbit from './Orbit';
import Strike from './Strike';
import Words from './Words';
import { scrollToId } from '../constants';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-forest-800 text-cream">
      <div className="recede">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_70%_at_72%_45%,#2A4A3B_0%,transparent_70%)]"
          aria-hidden="true"
        />
        <div className="shell relative grid items-center gap-x-4 gap-y-10 pb-24 pt-32 lg:min-h-[max(100svh,820px)] lg:grid-cols-[1fr_1.1fr] lg:pb-28 lg:pt-28">
          <div className="relative z-10">
            <h1 className="font-serif text-[clamp(2.75rem,5.6vw,5rem)] font-medium leading-[1.02]">
              <Words now text="We don’t chase" />{' '}
              <Strike now delay={1.1} color="#D3B680" width={6}><Words now text="likes." start={3} /></Strike>{' '}
              <Words now text="We build sales and authority." start={6} />
            </h1>
            <p className="rise mt-7 max-w-lg text-lg leading-relaxed text-forest-100" style={{ '--d': '0.1s' } as React.CSSProperties}>
              Grow your brand online with Reels made to be watched, content people recognize, and measurable Meta Ads
              designed to turn attention into qualified inquiries.
            </p>
            <div className="rise mt-9 flex flex-wrap gap-3" style={{ '--d': '0.25s' } as React.CSSProperties}>
              <a href="#audit" className="btn btn-gold">
                Get your free growth plan
                <ArrowRight size={17} className="btn-arrow" aria-hidden="true" />
              </a>
              <button type="button" onClick={() => scrollToId('packages')} className="btn btn-line">
                See packages
              </button>
            </div>
            <p className="rise mt-9 text-sm text-forest-100" style={{ '--d': '0.4s' } as React.CSSProperties}>
              Digital and social media marketing agency. Faisalabad, Pakistan, working worldwide.
            </p>
          </div>
          <div className="min-w-0 lg:-mr-16 xl:-mr-24">
            <Orbit />
          </div>
        </div>
      </div>
    </section>
  );
}

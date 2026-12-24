import { useState, type CSSProperties } from 'react';
import { ArrowUpRight, Check, Play } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { whatsappLink, WHATSAPP_MESSAGES } from '../constants';
import { localCurrency, type Currency } from '../lib/currency';
import { morph } from '../lib/motion';

type Package = {
  name: string;
  price: string;
  usd: string;
  /** What arrives each month, drawn as small pictures on the card. */
  kit: { posts?: number; reels?: number; campaigns?: number };
  features: string[];
  popular?: boolean;
  note?: string;
};

type Catalog = {
  id: string;
  tab: string;
  subtitle: string;
  packages: Package[];
  banner?: string;
};

const CATALOGS: Catalog[] = [
  {
    id: 'smm',
    tab: 'Social Media Management',
    subtitle: 'Consistent Presence & Brand Authority',
    packages: [
      {
        name: 'Starter Presence',
        kit: { posts: 4 },
        price: 'PKR 7,000 / Mo',
        usd: 'USD 79 / Mo',
        features: [
          '4 Custom Branded Posters',
          'Captions & Hashtags',
          'Scheduled Publishing',
        ],
        note: 'Intro posts and Reels not included',
      },
      {
        name: 'Growth Starter',
        kit: { posts: 5, reels: 1 },
        price: 'PKR 10,000 / Mo',
        usd: 'USD 99 / Mo',
        features: [
          '5 Custom Branded Posters',
          '1 Bonus Intro Video',
          'Captions & Niche Hashtags',
          'Scheduled Publishing',
        ],
      },
      {
        name: 'Standard Growth',
        kit: { posts: 14, reels: 2 },
        price: 'PKR 30,000 / Mo',
        usd: 'USD 299 / Mo',
        popular: true,
        features: [
          '14 Custom Premium Posters',
          '2 Video Reels Included',
          'Full Profile Optimization',
          'End-to-End Scheduling',
        ],
      },
    ],
  },
  {
    id: 'reels',
    tab: 'Strategic Reels Production',
    subtitle: 'High-Retention Visuals',
    packages: [
      {
        name: 'Essential Reels',
        kit: { reels: 4 },
        price: 'PKR 15,000 / Mo',
        usd: 'USD 199 / Mo',
        features: [
          '4 Strategic Video Reels',
          'Scriptwriting & Hooks',
          'Voiceover & Audio Sync',
        ],
      },
      {
        name: 'Growth Reels',
        kit: { reels: 6 },
        price: 'PKR 20,000 / Mo',
        usd: 'USD 279 / Mo',
        popular: true,
        features: [
          '6 Strategic Video Reels',
          'Trend Research & Viral Formats',
          'Dynamic Captions & Sound Design',
        ],
      },
    ],
  },
  {
    id: 'ads',
    tab: 'Meta Ads Management',
    subtitle: 'Targeted Client Acquisition',
    banner: 'Agency fee only. Ad spend paid directly to Meta. Results vary by offer, audience, creative and budget.',
    packages: [
      {
        name: 'Campaign Essentials',
        kit: { campaigns: 2 },
        price: 'PKR 25,000 / Mo',
        usd: 'USD 249 / Mo',
        features: [
          'Up to 2 Active Ad Campaigns',
          'Audience Research',
          'Converting Ad Copy',
        ],
      },
      {
        name: 'Advanced Growth',
        kit: { campaigns: 4 },
        price: 'PKR 30,000 / Mo',
        usd: 'USD 349 / Mo',
        popular: true,
        features: [
          'Up to 4 Active Ad Campaigns',
          'A/B Split Testing',
          'Retargeting Setup',
          'Weekly Optimization',
        ],
      },
    ],
  },
];

const ART = ['pizza-restaurant', 'international-skincare', 'dental-clinic', 'burger-restaurant', 'healthcare-clinic', 'family-hospital'];
const art = (i: number) => `/portfolio/thumbs/${ART[i % ART.length]}.webp`;

/** The month's work at a glance: upright tiles are posts, tall ones are Reels, wide ones are ad campaigns. */
function Kit({ kit, popular }: { kit: Package['kit']; popular?: boolean }) {
  const tiles = [
    ...Array.from({ length: kit.posts ?? 0 }, () => 'post' as const),
    ...Array.from({ length: kit.reels ?? 0 }, () => 'reel' as const),
    ...Array.from({ length: kit.campaigns ?? 0 }, () => 'ad' as const),
  ];
  const size = { post: 'h-10 w-8', reel: 'h-14 w-8', ad: 'h-14 w-[4.5rem]' };
  return (
    <div className="mt-6 flex min-h-[56px] flex-wrap items-end gap-1.5" aria-hidden="true">
      {tiles.map((kind, i) => (
        <span
          key={i}
          className={`pop relative overflow-hidden rounded-md ${size[kind]} ${kind === 'reel' ? 'ring-2 ring-gold-500' : ''}`}
          style={{ '--d': `${0.25 + i * 0.045}s` } as CSSProperties}
        >
          <img src={art(i)} alt="" loading="lazy" className="h-full w-full object-cover" />
          {kind === 'reel' && <span className="absolute inset-0 flex items-center justify-center bg-forest-900/35 text-cream"><Play size={13} fill="currentColor" /></span>}
          {kind === 'ad' && <span className={`absolute inset-x-0 bottom-0 flex h-4 items-center justify-end px-1 ${popular ? 'bg-gold-400' : 'bg-forest-700'}`}><ArrowUpRight size={11} className={popular ? 'text-forest-900' : 'text-cream'} /></span>}
        </span>
      ))}
    </div>
  );
}

function PackageCard({ pkg, currency, order }: { pkg: Package; currency: Currency; order: number }) {
  const { name, price, usd, kit, features, popular, note } = pkg;
  const [main, other] = currency === 'PKR' ? [price, usd] : [usd, price];
  const audience = currency === 'PKR' ? 'outside Pakistan' : 'in Pakistan';

  return (
    <article
      className={`rise group relative flex h-full min-w-0 flex-col rounded-[2rem] p-6 sm:p-8 transition-transform duration-500 ease-out hover:-translate-y-2 ${
        popular ? 'bg-forest-700 text-cream shadow-popular lg:-my-4 lg:py-12' : 'bg-linen'
      }`}
      style={{ '--d': `${order * 0.09}s` } as CSSProperties}
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-serif text-2xl font-medium">{name}</h3>
        {popular && <span className="rounded-full bg-gold-400 px-3 py-1 text-[13px] font-semibold text-forest-900">Recommended</span>}
      </div>
      <p className="mt-5 overflow-hidden whitespace-nowrap pb-1.5 font-serif text-[2.1rem] font-medium sm:text-[2.5rem] leading-tight tracking-tight">
        <span key={currency} className="roll" style={{ '--d': `${order * 0.06}s` } as CSSProperties}>
          {main.replace(' / Mo', '')}
          <span className={`font-sans text-base tracking-normal ${popular ? 'text-forest-100' : 'text-forest-500'}`}> a month</span>
        </span>
      </p>
      <p className={`mt-1 text-[15px] ${popular ? 'text-forest-100' : 'text-forest-500'}`}>
        {other.replace(' / Mo', '')} for clients {audience}
      </p>

      <Kit kit={kit} popular={popular} />

      <ul className={`mt-7 flex flex-1 flex-col gap-3.5 border-t pt-7 ${popular ? 'border-cream/20' : 'border-forest-700/15'}`}>
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-3 leading-snug">
            <Check size={18} aria-hidden="true" className={`mt-0.5 shrink-0 ${popular ? 'text-gold-400' : 'text-gold-600'}`} />
            {feature}
          </li>
        ))}
      </ul>

      {note && <p className="mt-5 text-sm text-forest-500">{note}</p>}

      <a
        href={whatsappLink(WHATSAPP_MESSAGES.package(name, `${price} / ${usd}`))}
        target="_blank"
        rel="noopener noreferrer"
        className={`btn mt-8 ${popular ? 'btn-gold' : 'btn-green'}`}
      >
        Enquire about this package
      </a>
    </article>
  );
}

export default function Pricing() {
  const [activeId, setActiveId] = useState(CATALOGS[0].id);
  const [currency, setCurrency] = useState<Currency>(localCurrency);
  const active = CATALOGS.find((c) => c.id === activeId) ?? CATALOGS[0];

  return (
    <section id="packages" className="bg-cream pb-28 lg:pb-36">
      <div className="shell">
        <div className="border-t border-forest-700/15 pt-24 lg:pt-32">
          <SectionHeading
            title="Clear prices, clear deliverables"
            subtitle="PKR prices apply to clients in Pakistan, USD prices to clients elsewhere. Confirm scope, content approvals and any additional costs before booking."
          />
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-col gap-1 rounded-[1.75rem] bg-linen p-1.5 sm:flex-row sm:rounded-full" role="group" aria-label="Service catalogs">
            {CATALOGS.map((catalog) => {
              const isActive = catalog.id === activeId;
              return (
                <button
                  key={catalog.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => { if (!isActive) morph('tabs', () => setActiveId(catalog.id)); }}
                  className={`relative min-h-[44px] rounded-full px-5 text-[15px] font-medium ${isActive ? 'text-cream' : 'text-forest-700 hover:text-forest-900'}`}
                >
                  {isActive && <span data-pill="" className="absolute inset-0 rounded-full bg-forest-700" />}
                  <span data-tab-label="" style={{ '--label': `label-${catalog.id}` } as CSSProperties} className="relative inline-block">{catalog.tab}</span>
                </button>
              );
            })}
          </div>
          <div className="flex rounded-full bg-linen p-1.5" role="group" aria-label="Currency">
            {(['PKR', 'USD'] as const).map((code) => (
              <button
                key={code}
                type="button"
                aria-pressed={currency === code}
                onClick={() => setCurrency(code)}
                className={`min-h-[44px] rounded-full px-5 text-[15px] font-medium transition-colors duration-300 ${currency === code ? 'bg-gold-400 text-forest-900' : 'text-forest-700'}`}
              >
                {code}
              </button>
            ))}
          </div>
        </div>

        <p key={`${active.id}-subtitle`} className="rise mt-10 font-serif text-2xl">{active.subtitle}</p>

        <div
          key={active.id}
          className={`mt-10 grid gap-6 lg:mt-14 ${active.packages.length === 3 ? 'lg:grid-cols-3' : 'max-w-4xl md:grid-cols-2'}`}
        >
          {active.packages.map((pkg, i) => (
            <PackageCard key={pkg.name} pkg={pkg} currency={currency} order={i} />
          ))}
        </div>

        {active.banner && <p className="fade mt-12 max-w-2xl text-forest-500">{active.banner}</p>}
      </div>
    </section>
  );
}

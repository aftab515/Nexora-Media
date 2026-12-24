import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowUpRight, ImageOff, Plus, X } from 'lucide-react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { whatsappLink } from '../constants';
import { morph } from '../lib/motion';

type Category = 'All' | 'Food & Restaurants' | 'Healthcare' | 'Beauty & Wellness' | 'International Brands';

type Concept = {
  title: string;
  category: Exclude<Category, 'All'>;
  niche: string;
  image: string;
  description: string;
};

const CONCEPTS: Concept[] = [
  {
    title: 'Ember & Crust',
    category: 'Food & Restaurants',
    niche: 'Pizza restaurant',
    image: '/portfolio/pizza-restaurant.webp',
    description: 'An appetite-led campaign concept combining product photography, warm lighting and an immediate order-focused message.',
  },
  {
    title: 'Pearl Dental Studio',
    category: 'Healthcare',
    niche: 'Dental clinic',
    image: '/portfolio/dental-clinic.webp',
    description: 'A welcoming dental brand concept that emphasizes comfort, clarity and professional presentation.',
  },
  {
    title: 'Velune Skincare',
    category: 'International Brands',
    niche: 'Beauty & cosmetics',
    image: '/portfolio/international-skincare.webp',
    description: 'A premium editorial direction for a global-facing skincare brand, using product-focused storytelling and restrained typography.',
  },
  {
    title: 'Stack House',
    category: 'Food & Restaurants',
    niche: 'Burger restaurant',
    image: '/portfolio/burger-restaurant.webp',
    description: 'A bold, high-contrast creative direction for a burger brand, built around cravings, texture and memorable food presentation.',
  },
  {
    title: 'Derma & Co. Skin Clinic',
    category: 'Beauty & Wellness',
    niche: 'Dermatology & skin care',
    image: '/portfolio/healthcare-clinic.webp',
    description: 'A calm, consultation-led skin clinic concept focused on clear information and a distinctive, natural visual palette.',
  },
  {
    title: 'Compassionate Care',
    category: 'Healthcare',
    niche: 'Family hospital',
    image: '/portfolio/family-hospital.webp',
    description: 'An accessible visual system for communicating family healthcare services and patient-focused information.',
  },
];

const CATEGORIES: Category[] = ['All', 'Food & Restaurants', 'Healthcare', 'Beauty & Wellness', 'International Brands'];

const slug = (title: string) => 'card-' + title.toLowerCase().replace(/[^a-z]+/g, '-');

function ConceptImage({ concept }: { concept: Concept }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-3 bg-linen px-6 text-center text-forest-600">
        <ImageOff size={32} aria-hidden="true" />
        <p className="text-sm">This image did not load</p>
      </div>
    );
  }
  return (
    <img
      src={concept.image}
      alt={`Illustrative Nexora Media concept artwork for ${concept.niche}: ${concept.title}`}
      loading="lazy"
      decoding="async"
      width={960}
      height={1200}
      onError={() => setFailed(true)}
      className="h-full w-full object-cover"
    />
  );
}

function Lightbox({ concept, onClose }: { concept: Concept; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => { dialog.current?.showModal(); }, []);

  return (
    <dialog
      ref={dialog}
      aria-label={concept.title}
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
      className="lightbox m-auto max-h-[92dvh] w-[min(1000px,calc(100vw-32px))] max-w-none overflow-y-auto rounded-[2rem] bg-cream text-forest-700"
    >
      <div className="grid md:grid-cols-[1.1fr_1fr]">
        <img src={concept.image} alt="" width={960} height={1200} style={{ viewTransitionName: 'lightbox' }} className="h-auto w-full" />
        <div className="flex flex-col p-7 sm:p-10">
          <button type="button" onClick={onClose} aria-label="Close" className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-cream text-forest-700 shadow-card transition-transform duration-300 hover:rotate-90">
            <X size={20} />
          </button>
          <p className="mt-2 text-[15px] text-forest-500 md:mt-10">{concept.niche}</p>
          <h3 className="mt-1 font-serif text-4xl font-medium">{concept.title}</h3>
          <p className="mt-5 text-[17px] leading-relaxed text-forest-500">{concept.description}</p>
          <p className="mt-5 text-[15px] leading-relaxed text-forest-500">A fictional brand, made to show a creative direction. Not a client project.</p>
          <a
            href={whatsappLink(`Hi Nexora Media! I would like to discuss a creative campaign for my business inspired by your ${concept.title} concept.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-green mt-8 md:mt-auto"
          >
            Discuss a similar campaign <ArrowUpRight size={17} className="btn-arrow" aria-hidden="true" />
          </a>
        </div>
      </div>
    </dialog>
  );
}

export default function Showcase() {
  const [active, setActive] = useState<Category>('All');
  const [filtered, setFiltered] = useState(false);
  const [open, setOpen] = useState<Concept | null>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const visible = active === 'All' ? CONCEPTS : CONCEPTS.filter(concept => concept.category === active);

  const filter = (category: Category) => {
    if (category === active) return;
    morph('gallery', () => { setFiltered(true); setActive(category); });
  };

  // The clicked picture itself grows into the dialog, and shrinks back on close.
  const openConcept = (concept: Concept, button: HTMLButtonElement) => {
    opener.current = button;
    button.style.viewTransitionName = 'lightbox';
    morph('lightbox', () => { button.style.viewTransitionName = ''; setOpen(concept); });
  };
  const closeConcept = () => {
    const button = opener.current;
    morph('lightbox', () => {
      setOpen(null);
      if (button) button.style.viewTransitionName = 'lightbox';
    }).then(() => {
      if (!button) return;
      button.style.viewTransitionName = '';
      button.focus({ preventScroll: true });
    });
  };

  return (
    <section id="showcase" className="bg-cream py-24 lg:py-32">
      <div className="shell">
        <SectionHeading
          title="Creative concepts across industries"
          subtitle="Sample campaigns for fictional brands, made to show our creative direction. They are not commissioned client projects, testimonials or verified results."
        />
        <div className="mt-12 flex flex-wrap items-center gap-2" role="group" aria-label="Filter portfolio by industry">
          {CATEGORIES.map(category => (
            <button
              key={category}
              type="button"
              aria-pressed={active === category}
              onClick={() => filter(category)}
              className={`min-h-[44px] rounded-full border px-5 text-[15px] font-medium transition-colors duration-300 ${active === category ? 'border-forest-700 bg-forest-700 text-cream' : 'border-forest-700/25 text-forest-700 hover:border-forest-700'}`}
            >
              {category}
            </button>
          ))}
          <p className="ml-auto text-sm text-forest-500" aria-live="polite">
            Showing {visible.length} of {CONCEPTS.length} concepts
          </p>
        </div>
        {/* A swipeable row on phones, a grid from tablet size up. */}
        <div className="-mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scroll-padding-inline:20px] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-x-7 sm:gap-y-14 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3">
          {visible.map((concept, index) => (
            <Reveal key={concept.title} wipe instant={filtered} className="w-[80vw] max-w-[340px] shrink-0 snap-start sm:w-auto sm:max-w-none" delay={(index % 3) * 110}>
              <article
                data-concept-image={concept.image}
                data-card=""
                style={{ '--card': slug(concept.title) } as CSSProperties}
                className="group"
              >
                <button
                  type="button"
                  onClick={(event) => openConcept(concept, event.currentTarget)}
                  aria-label={`Open ${concept.title}`}
                  className="wipe relative block aspect-[4/5] w-full overflow-hidden rounded-3xl"
                >
                  <span className="block h-full transition-transform duration-1000 ease-out group-hover:scale-[1.05]"><ConceptImage concept={concept} /></span>
                  <span className="absolute bottom-4 right-4 flex h-12 w-12 items-center justify-center rounded-full bg-cream text-forest-700 transition-transform duration-500 ease-out group-hover:rotate-90 group-hover:scale-110"><Plus size={20} aria-hidden="true" /></span>
                </button>
                <div className="wipe-text mt-5 flex items-baseline justify-between gap-4">
                  <h3 className="font-serif text-2xl font-medium">{concept.title}</h3>
                  <p className="text-right text-[15px] text-forest-500">{concept.niche}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        {open && <Lightbox concept={open} onClose={closeConcept} />}
      </div>
    </section>
  );
}

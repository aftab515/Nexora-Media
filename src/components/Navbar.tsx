import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';
import { scrollToId, INDUSTRY_PAGES, SERVICE_PAGES, type IndustryId, type ServiceId } from '../constants';
import { prefersReducedMotion } from '../lib/motion';

type NavLink = { label: string; id: string; href?: string };

const HOME_LINKS: NavLink[] = [
  { label: 'About', id: 'about' },
  { label: 'Services', id: 'services' },
  { label: 'Industries', id: 'industries' },
  { label: 'Showcase', id: 'showcase' },
  { label: 'Packages', id: 'packages' },
  { label: 'Pilot Offer', id: 'pilot' },
  { label: 'Our System', id: 'system' },
  { label: 'Growth Planner', id: 'audit' },
  { label: 'Contact', id: 'contact' },
];

/** Industry pages link to each other, and to the home page sections they rely on. */
const PAGE_LINKS: NavLink[] = [
  { label: 'Home', id: 'home', href: '/' },
  ...INDUSTRY_PAGES,
  { label: 'Packages', id: 'packages', href: '/#packages' },
  { label: 'Pilot Offer', id: 'pilot', href: '/#pilot' },
  { label: 'Contact', id: 'contact' },
];

const SERVICE_LINKS: NavLink[] = [
  { label: 'Home', id: 'home', href: '/' },
  ...SERVICE_PAGES,
  { label: 'Contact', id: 'contact' },
];

/** The section crossing the middle of the screen. */
function useCurrentSection(links: NavLink[]) {
  const [current, setCurrent] = useState('');
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) setCurrent(entry.target.id);
        else setCurrent((id) => (id === entry.target.id ? '' : id));
      }),
      { rootMargin: '-45% 0px -54% 0px' }
    );
    links.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, [links]);
  return current;
}

/** Another page is a link, a section of this page is a button. */
function NavItem({ link, go, current, className, style }: {
  link: NavLink;
  go: (id: string) => void;
  current?: 'page' | 'true';
  className: string;
  style?: CSSProperties;
}) {
  const shared = { 'data-link': link.id, 'aria-current': current, className, style };
  return link.href
    ? <a href={link.href} {...shared}>{link.label}</a>
    : <button type="button" onClick={() => go(link.id)} {...shared}>{link.label}</button>;
}

export default function Navbar({ page }: { page?: IndustryId | ServiceId }) {
  const [open, setOpen] = useState(false);
  const links = !page ? HOME_LINKS : SERVICE_PAGES.some(({ id }) => id === page) ? SERVICE_LINKS : PAGE_LINKS;
  const section = useCurrentSection(links);
  const current = section || page || '';
  const list = useRef<HTMLUListElement>(null);
  const marker = useRef<HTMLSpanElement>(null);

  // One gold marker slides between the links instead of each link having its own.
  useEffect(() => {
    const move = () => {
      const link = list.current?.querySelector<HTMLElement>(`[data-link="${current}"]`);
      if (!marker.current) return;
      marker.current.style.opacity = link ? '1' : '0';
      if (link) {
        marker.current.style.transform = `translateX(${link.offsetLeft}px)`;
        marker.current.style.width = `${link.offsetWidth}px`;
      }
    };
    move();
    window.addEventListener('resize', move);
    return () => window.removeEventListener('resize', move);
  }, [current]);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    scrollToId(id);
  };

  return (
    <header className="site-header fixed inset-x-0 top-0 z-50 px-3 pt-3">
      <div className="page-progress fixed inset-x-0 top-0 h-[3px] bg-gold-400" aria-hidden="true" />
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[1.75rem] bg-cream shadow-[0_16px_40px_-20px_rgba(15,31,24,0.55)]">
        <nav className="flex h-[68px] items-center justify-between pl-5 pr-3" aria-label="Main">
          {page ? (
            <a href="/" className="shrink-0" aria-label="Nexora Media home"><Logo /></a>
          ) : (
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })}
              className="shrink-0"
              aria-label="Back to top"
            >
              <Logo />
            </button>
          )}

          <ul ref={list} className="relative hidden items-center gap-5 xl:flex">
            {links.map((link) => (
              <li key={link.id}>
                <NavItem
                  link={link}
                  go={go}
                  current={current === link.id ? (link.id === page ? 'page' : 'true') : undefined}
                  className={`py-3 text-sm font-medium transition-colors ${current === link.id ? 'text-forest-900' : 'text-forest-500 hover:text-forest-900'}`}
                />
              </li>
            ))}
            <span ref={marker} aria-hidden="true" className="absolute bottom-1.5 left-0 h-0.5 w-0 rounded-full bg-gold-500 opacity-0 transition-[transform,width,opacity] duration-500 ease-out" />
          </ul>

          <div className="flex items-center gap-2">
            <a href="/#audit" onClick={() => setOpen(false)} className="btn btn-green hidden !min-h-[44px] !px-5 !py-2.5 !text-sm sm:inline-flex">
              Free growth plan
            </a>
            <button
              onClick={() => setOpen(!open)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-forest-700 transition-colors hover:bg-linen xl:hidden"
              aria-label="Toggle menu"
              aria-expanded={open}
              aria-controls="mobile-navigation"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </nav>

        <div
          id="mobile-navigation"
          className={`grid transition-[grid-template-rows,visibility] duration-500 ease-out xl:hidden ${open ? 'visible grid-rows-[1fr]' : 'invisible grid-rows-[0fr]'}`}
        >
          <ul className="max-h-[calc(100svh-100px)] min-h-0 overflow-y-auto px-3">
            {links.map((link, i) => (
              <li key={link.id} className="border-t border-forest-700/10">
                <NavItem
                  link={link}
                  go={go}
                  current={link.id === page ? 'page' : undefined}
                  className={`block w-full px-3 py-3 text-left font-serif text-xl text-forest-700 transition-[opacity,transform] duration-500 ease-out ${open ? '' : 'translate-y-4 opacity-0'}`}
                  style={{ transitionDelay: open ? `${80 + i * 35}ms` : '0ms' }}
                />
              </li>
            ))}
            <li className="pb-4 pt-3 sm:hidden">
              <a href="/#audit" onClick={() => setOpen(false)} className="btn btn-green w-full">Free growth plan</a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}

import { MessageCircle } from 'lucide-react';
import Logo from './Logo';
import { whatsappLink, INDUSTRY_PAGES, SERVICE_PAGES, WHATSAPP_MESSAGES, INSTAGRAM_URL, FACEBOOK_URL, CONTACT_EMAIL } from '../constants';

const QUICK_LINKS = [
  { label: 'About', href: '/#about' },
  { label: 'Services', href: '/#services' },
  { label: 'Industries', href: '/#industries' },
  { label: 'Showcase', href: '/#showcase' },
  { label: 'Packages', href: '/#packages' },
  { label: 'Our System', href: '/#system' },
  { label: 'Growth Planner', href: '/#audit' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-forest-900 pb-28 text-cream">
      <div className="shell border-t border-cream/15 pt-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_0.9fr_1fr]">
          <div>
            <Logo light />
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-forest-100">
              A digital and social media marketing agency turning attention into sales and authority.
            </p>
            <p className="mt-5 text-sm font-medium text-forest-100">
              Faisalabad, Pakistan. Serving brands across Pakistan and worldwide.
            </p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-gold-400">
              <a className="underline" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Instagram @nexoramedia792</a>
              <a className="underline" href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer">Facebook</a>
              <a className="underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </div>
          </div>

          <div>
            <h3 className="font-serif text-xl">Explore</h3>
            <ul className="mt-5 grid grid-cols-2 gap-x-6">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-block py-2 text-[15px] text-forest-100 transition-colors duration-300 hover:text-gold-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            {[
              { title: 'Services', pages: SERVICE_PAGES },
              { title: 'Who we help', pages: INDUSTRY_PAGES },
            ].map(({ title, pages }) => (
              <nav key={title} aria-label={title} className="mb-9">
                <h3 className="font-serif text-xl">{title}</h3>
                <ul className="mt-5">
                  {pages.map((page) => (
                    <li key={page.id}>
                      <a href={page.href} className="inline-block py-2 text-[15px] text-forest-100 transition-colors duration-300 hover:text-gold-400">
                        {page.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          <div>
            <h3 className="font-serif text-xl">Start today</h3>
            <p className="mt-5 text-[15px] leading-relaxed text-forest-100">
              Get a free preliminary growth plan based on your business goals, or contact Nexora for a manual page review.
            </p>
            <a
              href="/#audit"
              className="btn btn-gold mt-6"
            >
              Get a free growth plan
            </a>
          </div>
        </div>

        <details id="privacy" className="mt-10 rounded-2xl border border-cream/20 p-5 text-sm leading-relaxed text-forest-100">
          <summary className="cursor-pointer font-semibold text-cream">Privacy notice</summary>
          <p className="mt-3">The growth planner uses your business name, public page link, industry and answers in your browser to prepare recommendations. It does not automatically submit your answers to Nexora. If you choose to send a WhatsApp message, those details are shared with the recipient through WhatsApp. Nexora may use messages sent to Nexora to respond to your inquiry. Copying a draft places it on your device clipboard. This website uses Vercel Web Analytics to count page visits in aggregate; it does not use cookies or identify individual visitors. Please do not include passwords, patient details or other sensitive information. Contact Nexora via WhatsApp with questions about your inquiry or requests concerning your information.</p>
        </details>
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-cream/20 pt-8 sm:flex-row">
          <p className="text-sm text-forest-100">
            &copy; <span suppressHydrationWarning>{year}</span> Nexora Media. All rights reserved. Stock photography from Pexels.
          </p>
        </div>
      </div>
    </footer>
  );
}

export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink(WHATSAPP_MESSAGES.general)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Nexora Media on WhatsApp"
      className="chat-button group fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-gold-400 text-forest-900 shadow-popular transition-transform duration-300 ease-out hover:scale-110"
    >
      <MessageCircle size={26} className="transition-transform duration-300 group-hover:scale-110" />
      <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-full bg-forest-800 px-4 py-2 text-sm font-semibold text-cream opacity-0 shadow-card transition-all duration-300 group-hover:opacity-100">
        Chat with us
      </span>
    </a>
  );
}

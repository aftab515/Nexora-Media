import { ArrowUpRight, MessageCircle } from 'lucide-react';
import Reveal from './Reveal';
import Words from './Words';
import { whatsappLink, WHATSAPP_MESSAGES, WHATSAPP_DISPLAY, INSTAGRAM_URL, FACEBOOK_URL, CONTACT_EMAIL } from '../constants';

const CHANNELS = [
  { name: 'WhatsApp', value: WHATSAPP_DISPLAY, href: whatsappLink(WHATSAPP_MESSAGES.general) },
  { name: 'Instagram', value: '@nexoramedia792', href: INSTAGRAM_URL },
  { name: 'Facebook', value: 'Nexora Media', href: FACEBOOK_URL },
  { name: 'Email', value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
];

export default function Contact() {
  return (
    <section id="contact" className="relative isolate bg-cream pb-20 pt-24 text-cream lg:pt-32">
      <div className="unfold absolute inset-0 -z-10 overflow-hidden bg-forest-900" aria-hidden="true">
        <img src="/photos/filming.webp" alt="" loading="lazy" decoding="async" className="drift h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-900 via-forest-900/60 to-forest-900" />
      </div>
      <div className="shell relative">
        <h2 className="max-w-4xl font-serif text-[clamp(2.75rem,7vw,6rem)] font-medium leading-none">
          <Words text="Tell us what your brand needs next." />
        </h2>
        <div className="mt-12 grid gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <p className="max-w-lg text-[17px] leading-relaxed text-forest-100">Share your business type, goals and public page link. We can discuss the relevant services, expected deliverables and next steps. No account passwords or sensitive customer information are needed.</p>
            <a href={whatsappLink(WHATSAPP_MESSAGES.general)} target="_blank" rel="noopener noreferrer" className="btn btn-gold mt-8"><MessageCircle size={18} aria-hidden="true" /> Start a WhatsApp inquiry</a>
          </Reveal>
          <ul className="border-b border-cream/20">
            {CHANNELS.map(({ name, value, href }, i) => (
              <li key={name}>
                <Reveal delay={i * 80}>
                  <a
                    href={href}
                    {...(href.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
                    className="group flex items-center gap-4 border-t border-cream/20 py-5 transition-[padding,color] duration-500 ease-out hover:pl-3 hover:text-gold-400"
                  >
                    <span className="w-20 shrink-0 sm:w-24 text-[15px] text-forest-100">{name}</span>
                    <span className="min-w-0 break-words font-serif text-[1.05rem] [overflow-wrap:anywhere] min-[420px]:text-xl sm:text-2xl">{value}</span>
                    <ArrowUpRight size={20} className="ml-auto shrink-0 transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden="true" />
                  </a>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

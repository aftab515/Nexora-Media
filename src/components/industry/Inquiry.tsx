import { useState } from 'react';
import { ArrowRight, Check, Mail, MessageCircle } from 'lucide-react';
import Words from '../Words';
import { CONTACT_EMAIL, INDUSTRY_PAGES, whatsappLink, type IndustryId } from '../../constants';
import type { IndustryContent } from '../../lib/industries';

/** Builds the visitor's first message from a few taps. Nothing is sent until they send it themselves. */
export default function Inquiry({ inquiry, page }: { inquiry: IndustryContent['inquiry']; page: IndustryId }) {
  const [name, setName] = useState('');
  const [needs, setNeeds] = useState<string[]>([]);

  const toggle = (need: string) =>
    setNeeds((current) => (current.includes(need) ? current.filter((item) => item !== need) : [...current, need]));

  const message = [
    'Hi Nexora Media!',
    name.trim() ? `I run ${inquiry.business} called ${name.trim()}.` : `I run ${inquiry.business}.`,
    needs.length ? `I am interested in:\n${inquiry.needs.filter((need) => needs.includes(need)).map((need) => `• ${need}`).join('\n')}` : 'I would like to discuss social media marketing.',
    'What would you suggest?',
  ].join('\n');

  return (
    <section id="contact" className="relative isolate bg-cream pb-20 pt-24 text-cream lg:pt-32">
      <div className="unfold absolute inset-0 -z-10 bg-forest-900" aria-hidden="true" />
      <div className="shell">
        <h2 className="max-w-4xl font-serif text-[clamp(2.75rem,6.5vw,5.5rem)] font-medium leading-none"><Words text={inquiry.title} /></h2>
        <div className="mt-14 grid gap-x-20 gap-y-12 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <label htmlFor="business-name" className="font-serif text-2xl">What is it called?</label>
            <input
              id="business-name"
              type="text"
              maxLength={80}
              autoComplete="organization"
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="mt-4 w-full rounded-2xl border border-cream/30 bg-forest-800 px-5 py-4 text-lg text-cream outline-none transition-[border-color,box-shadow] duration-300 focus:border-gold-400 focus:ring-4 focus:ring-gold-400/30"
            />
            <fieldset className="mt-10">
              <legend className="font-serif text-2xl">What do you need?</legend>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {inquiry.needs.map((need) => {
                  const picked = needs.includes(need);
                  return (
                    <button
                      key={need}
                      type="button"
                      aria-pressed={picked}
                      onClick={() => toggle(need)}
                      className={`inline-flex min-h-[48px] items-center gap-2 rounded-full border px-5 text-[15px] font-medium transition-colors duration-300 ${picked ? 'border-gold-400 bg-gold-400 text-forest-900' : 'border-cream/35 hover:border-cream'}`}
                    >
                      {picked && <Check size={16} aria-hidden="true" />}
                      {need}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          </div>

          <div>
            <p className="font-serif text-2xl">Your message</p>
            <p data-message="" className="mt-4 whitespace-pre-line rounded-[1.75rem] rounded-br-md bg-cream p-7 leading-relaxed text-forest-700 [overflow-wrap:anywhere]">{message}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
                <MessageCircle size={18} aria-hidden="true" /> Open in WhatsApp
              </a>
              <a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Social media marketing inquiry')}&body=${encodeURIComponent(message)}`} className="inline-flex min-h-[44px] items-center gap-2 font-semibold underline decoration-gold-500 decoration-2 underline-offset-[6px]">
                <Mail size={18} aria-hidden="true" /> Email it instead
              </a>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-forest-100">You can edit it before sending. We receive nothing until you press send. Please leave out passwords and private customer details.</p>
          </div>
        </div>

        <nav aria-label="Other industries" className="mt-20 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-cream/20 pt-8">
          <p className="text-forest-100">A different kind of business?</p>
          {[...INDUSTRY_PAGES.filter(({ id }) => id !== page), { id: 'all', label: 'All industries', href: '/#industries' }].map(({ id, label, href }) => (
            <a key={id} href={href} className="group inline-flex min-h-[44px] items-center gap-2 font-serif text-xl hover:text-gold-400">
              {label} <ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}

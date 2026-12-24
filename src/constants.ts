export const WHATSAPP_NUMBER = '923097631038';

export const WHATSAPP_DISPLAY = '+92 309 7631038';

export const INSTAGRAM_URL = 'https://www.instagram.com/nexoramedia792/';

export const FACEBOOK_URL = 'https://www.facebook.com/nexoramedia792';

export const CONTACT_EMAIL = 'nexoram792@gmail.com';

export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_MESSAGES = {
  general: 'Hi Nexora Media! I would like to know more about your services.',
  freeAudit: 'Hi Nexora Media! I would like to request a manual review of my social media page.',
  pilot: 'Hi Nexora Media! I would like to apply for the Founding Client Pilot (30 days at half price). My business is: ',
  industry: (industry: string) =>
    `Hi Nexora Media! I run a ${industry} business and would like to discuss social media marketing.`,
  service: (service: string) => `Hi Nexora Media! I would like to ask about ${service}.`,
  package: (name: string, price: string) =>
    `Hi Nexora Media! I'm interested in the ${name} (${price}) package.`,
};

/** The page written for each launch industry. */
export const INDUSTRY_PAGES = [
  { id: 'clinics', label: 'Clinics', href: '/dental-clinic-marketing' },
  { id: 'beauty', label: 'Beauty brands', href: '/beauty-brand-marketing' },
  { id: 'restaurants', label: 'Restaurants', href: '/restaurant-marketing' },
] as const;

export type IndustryId = (typeof INDUSTRY_PAGES)[number]['id'];

/** The page written for each service, and one for the home city. */
export const SERVICE_PAGES = [
  { id: 'management', label: 'Social media management', href: '/social-media-management' },
  { id: 'reels', label: 'Reels production', href: '/reels-production' },
  { id: 'ads', label: 'Meta Ads management', href: '/meta-ads-management' },
  { id: 'faisalabad', label: 'Marketing in Faisalabad', href: '/social-media-marketing-faisalabad' },
] as const;

export type ServiceId = (typeof SERVICE_PAGES)[number]['id'];

/** Scrolls to a section, or opens the home page there when this page does not have it. */
export function scrollToId(id: string) {
  const section = document.getElementById(id);
  if (!section) {
    window.location.assign(`/#${id}`);
    return;
  }
  section.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
}

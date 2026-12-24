import type { IndustryId } from '../constants';

export type Question = {
  /** What the customer asks before buying. */
  ask: string;
  format: 'Post' | 'Reel';
  /** Headline and small line on the sample post that answers it. */
  headline: string;
  line: string;
  why: string;
  photo: string;
};

export type PlanItem = { format: 'Post' | 'Reel'; title: string };

export type IndustryContent = {
  id: IndustryId;
  hero: { title: string; intro: string; photo: string; alt: string; bubbles: string[]; cta: string };
  questions: { title: string; subtitle: string; items: Question[] };
  /** Four weeks of Standard Growth: 14 posts and 2 Reels. */
  plan: { title: string; note: string; weeks: { theme: string; items: PlanItem[] }[] };
  promises: { title: string; items: { title: string; text: string }[] };
  /** Fictional concept artwork. Beauty shows the before and after comparison instead. */
  concepts: { image: string; name: string }[];
  start: { title: string; ads: string };
  faq: string[][];
  inquiry: { title: string; business: string; needs: string[] };
};

const post = (title: string): PlanItem => ({ format: 'Post', title });
const reel = (title: string): PlanItem => ({ format: 'Reel', title });

const RESULTS_FAQ = [
  'Do you guarantee results?',
  'No, and be careful with anyone who does. Results depend on your offer, area, prices, budget and how quickly inquiries are answered. We commit to the agreed work and an honest report.',
];

const clinics: IndustryContent = {
  id: 'clinics',
  hero: {
    title: 'Clinic marketing that answers patients before they call.',
    intro:
      'Social media marketing for dental and aesthetic clinics. We turn the questions your reception hears every day into posts, Reels and Meta Ads that lead to a WhatsApp inquiry.',
    photo: '/photos/industries/clinic-explain.webp',
    alt: 'A dentist showing a patient a model of teeth',
    bubbles: ['Will it hurt?', 'Who will treat me?', 'How much is it?'],
    cta: 'Discuss your clinic',
  },
  questions: {
    title: 'Every question a patient asks is a post',
    subtitle: 'Pick a question to see how we would answer it for a clinic.',
    items: [
      {
        ask: 'Will it hurt?',
        format: 'Reel',
        headline: 'What you will feel, step by step',
        line: 'Our dentist explains a root canal visit',
        why: 'People worry about this quietly and rarely ask. A calm answer from your own dentist shows them what the visit is like.',
        photo: '/photos/industries/clinic-consult.webp',
      },
      {
        ask: 'Who will treat me?',
        format: 'Post',
        headline: 'Meet the person behind the mask',
        line: 'Name, qualification, and what they treat',
        why: 'Your real team, with real credentials. A stock smile could belong to any clinic in the city.',
        photo: '/photos/industries/clinic-team.webp',
      },
      {
        ask: 'How much is it?',
        format: 'Post',
        headline: 'What changes the price of a crown',
        line: 'Material, tooth, and number of visits',
        why: 'You do not have to publish a price list. Explaining what the price depends on brings better informed inquiries.',
        photo: '/photos/clinic.webp',
      },
      {
        ask: 'How do I book?',
        format: 'Post',
        headline: 'Book your visit in one message',
        line: 'Send your name, the day, and the treatment',
        why: 'If booking needs a search for a phone number, some people stop there. We put the next step on the post itself.',
        photo: '/photos/industries/clinic-reception.webp',
      },
    ],
  },
  plan: {
    title: 'One month for a clinic, written out',
    note: 'A sample month. Yours is planned around your own treatments, doctors and opening hours, and nothing is published until you approve it.',
    weeks: [
      { theme: 'Meet the clinic', items: [post('Meet your dentist'), post('How we clean and sterilise our tools'), reel('A walk from the door to the chair'), post('Opening hours and how to find us')] },
      { theme: 'Answer the worries', items: [post('Will a root canal hurt?'), post('What happens at a first visit'), post('Nervous patient? Tell us this first'), post('Three signs not to wait')] },
      { theme: 'Explain the treatments', items: [reel('The dentist answers the question of the week'), post('Whitening: who it suits, and who it does not'), post('Braces or aligners?'), post('What changes the price of a crown')] },
      { theme: 'Make booking easy', items: [post('Care after an extraction'), post('How to book on WhatsApp'), post('What to bring to your appointment'), post('A child’s first check-up')] },
    ],
  },
  promises: {
    title: 'Careful, because it is healthcare',
    items: [
      { title: 'Consent in writing', text: 'No patient photo, story or X-ray is used without written permission, and patients can say no.' },
      { title: 'Your doctor signs off', text: 'Medical statements are checked by your own clinician before anything is published.' },
      { title: 'Ads within Meta’s rules', text: 'Cosmetic procedure ads go to adults only, and never make people feel bad about how they look.' },
      { title: 'No promised outcomes', text: 'We explain what a treatment involves. We do not promise a result on your behalf.' },
    ],
  },
  concepts: [
    { image: '/portfolio/dental-clinic.webp', name: 'Pearl Dental Studio' },
    { image: '/portfolio/healthcare-clinic.webp', name: 'Derma & Co. Skin Clinic' },
  ],
  start: {
    title: 'Three ways a clinic can start',
    ads: 'For a clinic with a clear treatment to promote and someone ready to answer inquiries.',
  },
  faq: [
    ['Do we need to film patients?', 'No. Your team, rooms, equipment and explanations are enough for a full month. Patients appear only if they agree in writing.'],
    ['Our doctor is camera shy. Is that a problem?', 'No. We can use voiceover, hands at work, or a written post under the doctor’s name.'],
    ['Can you show before and after photos?', 'Sometimes. It needs the patient’s written consent, a truthful picture, and a format that Meta and your professional regulator allow. We check each case with you first.'],
    ['Who replies to patients?', 'Your clinic does, because replies may involve medical advice and private details. We can prepare the welcome message and answers to common questions.'],
    ['Do you work with clinics outside Faisalabad?', 'Yes. We work remotely with clinics across Pakistan and abroad. You film short clips on a phone with our shot list, and we do the rest.'],
    RESULTS_FAQ,
  ],
  inquiry: {
    title: 'Tell us about your clinic',
    business: 'a clinic',
    needs: ['More appointment inquiries', 'Posts and Reels every month', 'Meta Ads', 'A better Instagram profile', 'The Founding Client Pilot'],
  },
};

const beauty: IndustryContent = {
  id: 'beauty',
  hero: {
    title: 'Beauty marketing that shows more than the bottle.',
    intro:
      'Social media marketing for skincare, makeup and cosmetics brands. We show texture, shade and routine, so people can picture the product on themselves before they message you to order.',
    photo: '/photos/industries/beauty-mirror.webp',
    alt: 'A woman applying lipstick in a mirror',
    bubbles: ['Which shade is that?', 'Is it sticky?', 'How do I order?'],
    cta: 'Discuss your beauty brand',
  },
  questions: {
    title: 'She cannot touch it, so show her',
    subtitle: 'A tester answers these questions in a shop. Online, your content has to. Pick one.',
    items: [
      {
        ask: 'What does it feel like?',
        format: 'Reel',
        headline: 'One swipe, in daylight, no filter',
        line: 'How our gel moves and settles on skin',
        why: 'Texture is the part a pack shot hides. Close, honest footage does the work of a tester.',
        photo: '/photos/industries/beauty-texture.webp',
      },
      {
        ask: 'Which shade is mine?',
        format: 'Post',
        headline: 'Two corals, side by side',
        line: 'Tell us which one you would wear',
        why: 'Shades shown next to each other, on more than one skin tone, leave much less to guess.',
        photo: '/photos/industries/beauty-shades.webp',
      },
      {
        ask: 'When do I use it?',
        format: 'Post',
        headline: 'Serum first. Then your cream.',
        line: 'The evening order, in three steps',
        why: 'A routine gives people a reason to save the post, and shows where your second product fits.',
        photo: '/photos/skincare.webp',
      },
      {
        ask: 'How do I order?',
        format: 'Post',
        headline: 'Message CREAM to order',
        line: 'Price, delivery time and payment in the reply',
        why: 'If the price is hidden and the DM goes quiet, the sale goes with it. We plan the reply as well as the post.',
        photo: '/photos/industries/beauty-cream.webp',
      },
    ],
  },
  plan: {
    title: 'One month for a beauty brand, written out',
    note: 'A sample month. Yours is planned around your own products, launches and stock, and nothing is published until you approve it.',
    weeks: [
      { theme: 'Show the product', items: [reel('Texture, up close, in daylight'), post('What is inside, in plain words'), post('Size, price and how long it lasts'), post('The story behind the brand')] },
      { theme: 'Help her choose', items: [post('Shades side by side'), post('Which one suits dry skin?'), post('Who should not use this product'), post('Your questions, answered')] },
      { theme: 'Build the routine', items: [reel('The three-minute morning'), post('What goes on first'), post('The mistake that wastes product'), post('How to store it in summer')] },
      { theme: 'Open the order', items: [post('The set, and what it saves'), post('Delivery and payment, explained'), post('How to spot the original'), post('Last days of this month’s offer')] },
    ],
  },
  promises: {
    title: 'Honest enough to be believed',
    items: [
      { title: 'No fake skin', text: 'We do not retouch texture or shade to sell a result the product cannot give.' },
      { title: 'No invented reviews', text: 'Only real customers, quoted with permission. If you have none yet, we start by collecting them.' },
      { title: 'Claims you can support', text: 'If a claim needs proof, we ask you for it before we write it.' },
      { title: 'Kind to the customer', text: 'We sell what the product does. We do not sell by making people feel bad about their skin, and Meta does not allow it in ads.' },
    ],
  },
  concepts: [],
  start: {
    title: 'Three ways a beauty brand can start',
    ads: 'For a brand with stock ready, clear prices, and a product that people already ask about.',
  },
  faq: [
    ['Do we need a professional photo shoot?', 'Not to begin. A phone, a window and our shot list cover the first month. A shoot makes sense later, for a launch or a website.'],
    ['Can you work with a brand that has just launched?', 'Yes. We start with the profile, the product basics and how to order, then build the routine and shade content.'],
    ['Do you find influencers or models?', 'It is not part of the listed packages. If a campaign needs a creator, we can discuss it separately, and any fee is agreed with you first.'],
    ['We sell through DMs, not a website. Is that fine?', 'Yes. We can plan content around DM and WhatsApp orders, including the replies your team sends.'],
    ['Do you work with beauty brands abroad?', 'Yes. We work remotely, in English, with USD prices for clients outside Pakistan. You can film on a phone or send us product samples if we agree on it.'],
    RESULTS_FAQ,
  ],
  inquiry: {
    title: 'Tell us about your brand',
    business: 'a beauty brand',
    needs: ['More orders on DM and WhatsApp', 'Product Reels', 'Posts every month', 'Meta Ads', 'A launch campaign', 'The Founding Client Pilot'],
  },
};

const restaurants: IndustryContent = {
  id: 'restaurants',
  hero: {
    title: 'Restaurant marketing for “where should we eat tonight?”',
    intro:
      'Social media marketing for restaurants and cafes. We show the food people crave, keep the menu easy to find, and point every post towards an order, a call or a table.',
    photo: '/photos/industries/restaurant-friends.webp',
    alt: 'Friends sharing a meal in a restaurant',
    bubbles: ['Where are you located?', 'Can I see the menu?', 'Table for six?'],
    cta: 'Discuss your restaurant',
  },
  questions: {
    title: 'What a hungry person checks first',
    subtitle: 'They decide in a few minutes, usually in a group chat. Pick a question to see the post that answers it.',
    items: [
      {
        ask: 'Is the food good?',
        format: 'Reel',
        headline: 'Straight off the flame',
        line: 'Ten seconds from pan to plate',
        why: 'Fire, steam and sound say it faster than a caption. All it takes is short clips from your own kitchen, on a normal working day.',
        photo: '/photos/industries/restaurant-flame.webp',
      },
      {
        ask: 'What does it cost?',
        format: 'Post',
        headline: 'Friday biryani, full plate',
        line: 'With the price on the picture',
        why: 'A price in the post answers the most common message you get, so your staff can take orders instead.',
        photo: '/photos/industries/restaurant-biryani.webp',
      },
      {
        ask: 'Is it right for family?',
        format: 'Post',
        headline: 'A table for eight, ready by eight',
        line: 'Tell us how many are coming',
        why: 'People choose a place for an occasion. Show the table, the room and the portions, not only a single dish.',
        photo: '/photos/table.webp',
      },
      {
        ask: 'Where are you?',
        format: 'Post',
        headline: 'Your table is two taps away',
        line: 'Map, timings and WhatsApp in our bio',
        why: 'Address, timings and how to book should never take a search. We fix the profile before we post.',
        photo: '/photos/industries/restaurant-tables.webp',
      },
    ],
  },
  plan: {
    title: 'One month for a restaurant, written out',
    note: 'A sample month. Yours is planned around your own menu, deals and busy days, and nothing is published until you approve it.',
    weeks: [
      { theme: 'Make them hungry', items: [reel('One dish, from flame to plate'), post('The dish people come back for'), post('This week’s special, with the price'), post('Where to find us, and when')] },
      { theme: 'Show the place', items: [post('The best table for a family of eight'), post('Meet the person behind the grill'), post('Our quiet hours, for a slow lunch'), post('How to book a table')] },
      { theme: 'Sell the menu', items: [reel('Filling the counter before the rush'), post('Three dishes for a first visit'), post('Lunch deal, everything included'), post('Mild, medium or hot?')] },
      { theme: 'Fill the slow days', items: [post('The Tuesday offer'), post('Order for the office'), post('Birthdays and small events'), post('Vote for the next new dish')] },
    ],
  },
  promises: {
    title: 'True to what arrives on the plate',
    items: [
      { title: 'Your food, not stock food', text: 'Your own dishes, filmed as you serve them. Guests should recognise the plate when it arrives.' },
      { title: 'Prices that match the menu', text: 'We check prices, timings and deals with you before each post goes out.' },
      { title: 'Ads close to your door', text: 'Local campaigns are aimed at the area you can serve or deliver to, not the whole country.' },
      { title: 'Out of the way of service', text: 'We plan filming around your quiet hours, with a short list of what we need.' },
    ],
  },
  concepts: [
    { image: '/portfolio/pizza-restaurant.webp', name: 'Ember & Crust' },
    { image: '/portfolio/burger-restaurant.webp', name: 'Stack House' },
  ],
  start: {
    title: 'Three ways a restaurant can start',
    ads: 'For a restaurant with a clear deal, a delivery area, and someone ready to answer the phone.',
  },
  faq: [
    ['Will you come and film in our kitchen?', 'If you are in Faisalabad, ask us about a visit. Elsewhere, your team films short clips on a phone with our shot list, and we edit them. Any travel is agreed before you book.'],
    ['Can you post our daily deals?', 'Yes, within the number of posts in your package. Send the deal and the price, and we design and schedule it.'],
    ['Do you plan for Ramadan and Eid?', 'Yes. Iftar and sehri menus, timings and Eid bookings need posts ready in advance, so tell us early what you plan to offer.'],
    ['Do you handle our reviews and messages?', 'Not in the listed packages. We can prepare replies to common questions so your staff answer faster.'],
    ['We run a small cafe. Is this too much for us?', 'Starter Presence covers four posts a month and is our smallest package. You can move up when it makes sense.'],
    RESULTS_FAQ,
  ],
  inquiry: {
    title: 'Tell us about your restaurant',
    business: 'a restaurant or cafe',
    needs: ['More orders and bookings', 'Food Reels', 'Posts every month', 'Local Meta Ads', 'Ramadan and Eid campaign', 'The Founding Client Pilot'],
  },
};

export const INDUSTRY_CONTENT: Record<IndustryId, IndustryContent> = { clinics, beauty, restaurants };

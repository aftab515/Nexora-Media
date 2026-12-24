import type { ServiceId } from '../constants';

type Item = { title: string; text: string };

export type ServiceContent = {
  /** Which illustration of the work sits beside the headline (see ServiceDemo). */
  demo: number;
  hero: { title: string; intro: string; cta: string };
  /** Completes "I would like to ask about …" in the WhatsApp message. */
  subject: string;
  work: { title: string; subtitle: string; items: Item[] };
  prices: { title: string; subtitle: string; catalogs: string[] };
  steps: { title: string; items: Item[] };
  fit: { title: string; yes: string[]; no: string[] };
  faq: string[][];
};

const management: ServiceContent = {
  demo: 2,
  hero: {
    title: 'Social media management, with the price on the page.',
    intro:
      'We plan, design, write and schedule your Instagram and Facebook posts every month. Packages start at PKR 7,000 a month in Pakistan and USD 79 for clients abroad.',
    cta: 'Ask about managing your page',
  },
  subject: 'social media management',
  work: {
    title: 'What managing your page means',
    subtitle: 'The work behind a page that looks after itself, from your side at least.',
    items: [
      { title: 'A plan for the month', text: 'Each post gets a job before it gets a design: explain a product, answer a question, show the team, or ask for the order.' },
      { title: 'Designs in your brand', text: 'Custom posters in your colours and fonts, so people recognise you before they read the name.' },
      { title: 'Captions people can act on', text: 'Written in English, Urdu or Roman Urdu, with hashtags for your niche and one clear next step.' },
      { title: 'Scheduled for you', text: 'You approve the content, we schedule it. Nothing goes out that you have not seen.' },
      { title: 'A profile that explains itself', text: 'With Standard Growth we also rework your bio, highlights and links, so a visitor knows what you sell and how to buy it.' },
    ],
  },
  prices: {
    title: 'Social media management packages and prices',
    subtitle: 'Three monthly packages. The number of posts is the main difference between them.',
    catalogs: ['smm'],
  },
  steps: {
    title: 'How your first month goes',
    items: [
      { title: 'You tell us the goal', text: 'More orders, more bookings, or a page that looks serious. We also ask for your logo, photos and prices.' },
      { title: 'We send the plan', text: 'A list of posts for the month. You move, change or remove anything before we design it.' },
      { title: 'You approve the designs', text: 'Posters and captions arrive for checking. Prices, offers and spellings are confirmed with you.' },
      { title: 'We schedule and review', text: 'Posts go out on the agreed days. At the end of the month we look at what people saved, shared and asked about.' },
    ],
  },
  fit: {
    title: 'Is it right for you?',
    yes: [
      'You know posting matters, but the week always runs out',
      'Your page has photos but no consistent look',
      'You can send photos and answer our questions within a day or two',
    ],
    no: [
      'You need someone to answer your comments and messages all day. That is not in the listed packages.',
      'You want followers bought or likes guaranteed. We do neither.',
      'You need sales this week. Ads are quicker, and we would rather tell you that.',
    ],
  },
  faq: [
    ['How much does social media management cost in Pakistan?', 'Our packages are PKR 7,000, PKR 10,000 and PKR 30,000 a month. The first covers 4 designed posts, the second 5 posts and an intro video, the third 14 posts and 2 Reels with profile optimization. Advertising spend is separate.'],
    ['Which platforms do you manage?', 'Instagram and Facebook are the core of the packages. If you also want the same content adapted for TikTok or another platform, ask us before booking so we can confirm the scope.'],
    ['Do I have to share my password?', 'No. We use Meta’s own access settings, which let you give and remove permission without sharing a password.'],
    ['Can I write the captions myself?', 'Yes. You can also send a rough voice note or a few lines, and we turn it into a finished caption. You approve every one.'],
    ['Do you reply to comments and messages?', 'Not in the listed packages. We can prepare answers to the questions you get most, so your own team replies faster.'],
    ['Which package should a new page start with?', 'Starter Presence keeps a small page active with one post a week. Standard Growth suits a business that wants three or four pieces of content a week, including Reels. You can move up later.'],
  ],
};

const reels: ServiceContent = {
  demo: 0,
  hero: {
    title: 'Reels production that starts with the first three seconds.',
    intro:
      'We write, edit and finish short vertical videos for Instagram and Facebook. You film on a phone with our shot list, and we do the rest. From PKR 15,000 a month in Pakistan, USD 199 abroad.',
    cta: 'Ask about Reels for your business',
  },
  subject: 'Reels production',
  work: {
    title: 'What goes into one Reel',
    subtitle: 'A Reel is a small sales conversation. These are its parts, in order.',
    items: [
      { title: 'The hook', text: 'The first line and the first picture. It has to give someone a reason not to scroll past.' },
      { title: 'The script', text: 'One idea per Reel, written the way your customers speak, in English, Urdu or Roman Urdu.' },
      { title: 'The shot list', text: 'A short list of clips for you to film: what, how close, and for how many seconds. A phone and a window are enough.' },
      { title: 'The edit', text: 'Cuts, voiceover and audio kept in time with the picture. Growth Reels adds dynamic captions and sound design.' },
      { title: 'The next step', text: 'Each Reel ends by asking for one thing: a comment, a message, a visit or an order.' },
    ],
  },
  prices: {
    title: 'Reels packages and prices',
    subtitle: 'Four or six Reels a month. Need only one or two? Standard Growth, under social media management, includes two.',
    catalogs: ['reels'],
  },
  steps: {
    title: 'From idea to finished Reel',
    items: [
      { title: 'Pick the topics', text: 'We suggest ideas from the questions your customers ask and the formats people are watching now.' },
      { title: 'Approve the scripts', text: 'You read them before anyone films. Changing a sentence is easier than filming again.' },
      { title: 'Film short clips', text: 'You or your team follow the shot list on a phone. In Faisalabad, ask us about a visit.' },
      { title: 'Check the edit', text: 'You watch the finished Reel and approve it before it is published.' },
    ],
  },
  fit: {
    title: 'Is it right for you?',
    yes: [
      'Your work looks good while it happens: cooking, treating, making, fitting, packing',
      'You explain the same thing to customers every day',
      'Someone on your team can film short clips once or twice a month',
    ],
    no: [
      'You need a cinema crew or a television advert. This is phone-first video.',
      'You want a promised number of views. Nobody controls that honestly.',
      'You cannot supply any footage at all. Talk to us first, as options are limited.',
    ],
  },
  faq: [
    ['How much does it cost to have Reels made?', 'Essential Reels is 4 Reels a month for PKR 15,000 in Pakistan or USD 199 abroad. Growth Reels is 6 a month for PKR 20,000 or USD 279, and adds trend research, dynamic captions and sound design.'],
    ['Do I have to appear on camera?', 'No. Hands at work, the product, the place and a voiceover can carry a whole Reel. A face helps people trust you, but it is your choice.'],
    ['Can you work with clients outside Pakistan?', 'Yes. You send clips online, we send back scripts and edits. We work in English and price in US dollars.'],
    ['What do I need to film with?', 'A recent phone, daylight and a steady place to rest it. The shot list tells you what to record.'],
    ['Do you publish the Reels too?', 'The Reels packages cover making the videos. If you want them scheduled with posts and captions, look at social media management, or ask us to combine the two.'],
    ['Can the same video go on TikTok?', 'A vertical Reel can also be used on TikTok. Music rights differ between the platforms, so tell us early and we will plan the audio for both.'],
  ],
};

const ads: ServiceContent = {
  demo: 1,
  hero: {
    title: 'Meta Ads management for inquiries, not just reach.',
    intro:
      'We set up and manage Facebook and Instagram ad campaigns that lead to a message, a call or an order. The agency fee starts at PKR 25,000 a month in Pakistan and USD 249 abroad. Your ad budget goes directly to Meta.',
    cta: 'Ask about your ads',
  },
  subject: 'Meta Ads management',
  work: {
    title: 'What we do that a Boost button does not',
    subtitle: 'Boosting shows one post to more people. A campaign is built around what you want them to do.',
    items: [
      { title: 'A goal you can count', text: 'WhatsApp messages, calls, bookings or orders. We agree on it before any money is spent.' },
      { title: 'Audience research', text: 'Who buys from you, where they are, and who should not see the ad because you cannot serve them.' },
      { title: 'Ad copy and creative direction', text: 'Words that name the problem, the offer and the next step, matched to the picture or video.' },
      { title: 'Split tests', text: 'With Advanced Growth we run versions against each other, and move the budget towards the one that brings inquiries.' },
      { title: 'Retargeting', text: 'Also in Advanced Growth: a second message for people who already watched, visited or asked.' },
    ],
  },
  prices: {
    title: 'Meta Ads management fees',
    subtitle: 'These are our fees for the work. What you spend on the ads is separate, and you pay it to Meta yourself.',
    catalogs: ['ads'],
  },
  steps: {
    title: 'How a campaign gets started',
    items: [
      { title: 'We check the basics', text: 'Your offer, your page, and who answers the messages. An ad cannot fix a slow reply.' },
      { title: 'You give us access', text: 'Through Meta’s own permission settings, to an ad account that belongs to you and stays yours.' },
      { title: 'We build, you approve', text: 'Audience, budget and ads are shown to you before anything goes live.' },
      { title: 'We watch and adjust', text: 'We compare cost per inquiry, stop what is not working, and tell you what we changed.' },
    ],
  },
  fit: {
    title: 'Is it right for you?',
    yes: [
      'You have a clear offer and a price people already pay',
      'Someone can answer new messages quickly',
      'You can set aside an ad budget on top of our fee, and give it time to be tested',
    ],
    no: [
      'Nobody has bought the product yet. Test it with people you know first.',
      'Your page is empty. People check it before they message, so start there.',
      'You need a guaranteed return. We report honestly, but nobody can promise that.',
    ],
  },
  faq: [
    ['How much do Facebook and Instagram ads cost in Pakistan?', 'There are two parts. Our management fee is PKR 25,000 a month for up to 2 campaigns, or PKR 30,000 for up to 4. The ad budget is separate, is paid directly to Meta, and is decided by you.'],
    ['How much should I spend on the ads themselves?', 'It depends on your area, your offer and what a customer is worth to you. We suggest a test budget you could afford to lose, then adjust it using the real cost per inquiry.'],
    ['Do you guarantee leads or a certain ROAS?', 'No. Results depend on the offer, price, competition, creative and how quickly you reply. We commit to the work and to honest reporting.'],
    ['Who owns the ad account?', 'You do. If we stop working together, the account, its history and its audiences stay with you.'],
    ['Can you take over campaigns that are already running?', 'Yes. We look at what has been spent and what came back, then keep, change or stop each campaign with your agreement.'],
    ['Do you design the ads?', 'The packages include audience research and ad copy. Tell us what photos and videos you already have. If you need new posts or Reels, they can be combined with our other packages.'],
  ],
};

const faisalabad: ServiceContent = {
  demo: 3,
  hero: {
    title: 'A social media marketing agency in Faisalabad, with prices you can see.',
    intro:
      'Nexora Media is based in Faisalabad. We make posts, Reels and Meta Ads for clinics, restaurants, beauty brands, shops and service businesses in the city, and work remotely with clients everywhere else.',
    cta: 'Talk to us on WhatsApp',
  },
  subject: 'social media marketing for my business in Faisalabad',
  work: {
    title: 'What a local business needs from its page',
    subtitle: 'Your next customer may be ten minutes away. They still check your page before they come.',
    items: [
      { title: 'Easy to find', text: 'Address, timings, map and WhatsApp number in the profile, not buried in an old post.' },
      { title: 'In the language they use', text: 'Urdu, Roman Urdu or English. We write for how your customers message you, not for how a brochure sounds.' },
      { title: 'Your real place', text: 'Your shop, kitchen, clinic and team, rather than stock photos that could be any city. For filming in Faisalabad, ask us about a visit.' },
      { title: 'Ads close to home', text: 'Local campaigns are aimed at the areas you serve or deliver to, so the budget is not spent on people who cannot reach you.' },
      { title: 'Ready for the season', text: 'Ramadan, Eid, weddings and winter sales need content prepared weeks ahead. We plan backwards from the date.' },
    ],
  },
  prices: {
    title: 'What social media marketing costs with us',
    subtitle: 'Every package we sell. Clients in Pakistan pay the rupee price, clients elsewhere pay in US dollars.',
    catalogs: ['smm', 'reels', 'ads'],
  },
  steps: {
    title: 'How to start',
    items: [
      { title: 'Send a message', text: 'Tell us your business, your area and what you want more of. A link to your page helps.' },
      { title: 'Get an honest opinion', text: 'We tell you what we would fix first, including when the answer is not a package.' },
      { title: 'Agree the scope', text: 'Deliverables, price, dates and who approves what, in writing, before you pay.' },
      { title: 'Begin with one month', text: 'See how we work, then decide whether to continue, change the package or stop.' },
    ],
  },
  fit: {
    title: 'Is it right for you?',
    yes: [
      'You run a clinic, restaurant, cafe, salon, shop or brand in or around Faisalabad',
      'You want to speak directly to the people doing the work',
      'You prefer a clear price to a long proposal',
    ],
    no: [
      'You need billboards, printing or television. We work on social media.',
      'You want a large team at your office every day',
      'You want guaranteed sales or followers. We will not promise either.',
    ],
  },
  faq: [
    ['How much does a social media marketing agency charge in Faisalabad?', 'Ours starts at PKR 7,000 a month for 4 designed posts. Reels start at PKR 15,000 a month and Meta Ads management at PKR 25,000 a month, with ad spend separate. Each agency sets its own prices, so compare what is included, not only the total.'],
    ['Can we meet in person?', 'Message us on WhatsApp and we will arrange the best way to talk. Most planning and approval happens on WhatsApp, which keeps it quick.'],
    ['Do you only work with businesses in Faisalabad?', 'No. We also work remotely with businesses across Pakistan and abroad, using WhatsApp, email and shared folders.'],
    ['Can you make posts in Urdu?', 'Yes. We design in Urdu script, Roman Urdu and English. You check names, prices and wording before anything is published.'],
    ['Do you have a trial offer?', 'We have a Founding Client Pilot: 30 days for PKR 15,000, half the price of Standard Growth, in exchange for an honest case study. It covers beauty brands, clinics and restaurants, with one place for each.'],
    ['Which package suits a small shop?', 'Starter Presence is the smallest, with one designed post a week. If you mainly need inquiries quickly and have an offer that already sells, ask us about ads instead.'],
  ],
};

export const SERVICE_CONTENT: Record<ServiceId, ServiceContent> = { management, reels, ads, faisalabad };

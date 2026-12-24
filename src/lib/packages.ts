export type Package = {
  name: string;
  price: string;
  usd: string;
  /** What arrives each month, drawn as small pictures on the card. */
  kit: { posts?: number; reels?: number; campaigns?: number };
  features: string[];
  popular?: boolean;
  note?: string;
};

export type Catalog = {
  id: string;
  tab: string;
  subtitle: string;
  packages: Package[];
  banner?: string;
};

export const CATALOGS: Catalog[] = [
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

/** Founding Client Pilot: the first month of Standard Growth at half price. */
export const PILOT = { price: 'PKR 15,000', regular: 'PKR 30,000', usd: 'USD 149', usdRegular: 'USD 299' };

export const findPackage = (name: string) => CATALOGS.flatMap((catalog) => catalog.packages).find((pkg) => pkg.name === name)!;

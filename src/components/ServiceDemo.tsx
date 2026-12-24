import type { CSSProperties } from 'react';
import { Check, MessageCircle } from 'lucide-react';

const at = (delay: number, extra: Record<string, string> = {}) => ({ '--d': `${delay}s`, ...extra }) as CSSProperties;

const REEL_BEATS = [
  { name: 'Hook', line: 'Wait for the last plate', grow: 3 },
  { name: 'Story', line: 'Made fresh, one at a time', grow: 6 },
  { name: 'Offer', line: 'Open until midnight', grow: 4 },
  { name: 'Action', line: 'Message us for a table', grow: 3 },
];

function ReelDemo() {
  const total = REEL_BEATS.reduce((sum, beat) => sum + beat.grow, 0);
  let elapsed = 0;
  return (
    <div className="absolute inset-0">
      <img src="/photos/filming.webp" alt="" className="settle h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-900 via-forest-900/30 to-forest-900/10" />
      <div className="absolute inset-x-6 bottom-6 sm:inset-x-8 sm:bottom-8">
        <ul className="space-y-1.5">
          {REEL_BEATS.map((beat, i) => (
            <li key={beat.name} className="rise font-serif text-xl leading-tight text-cream sm:text-2xl" style={at(0.4 + i * 0.9)}>{beat.line}</li>
          ))}
        </ul>
        <div className="mt-6 flex gap-1.5">
          {REEL_BEATS.map((beat) => {
            const delay = 0.4 + (elapsed / total) * 3.8;
            const time = (beat.grow / total) * 3.8;
            elapsed += beat.grow;
            return (
              <div key={beat.name} style={{ flexGrow: beat.grow, flexBasis: 0 }}>
                <div className="h-9 overflow-hidden rounded-lg bg-cream/20">
                  <div className="grow-x h-full bg-gold-400" style={at(delay, { '--t': `${time}s` })} />
                </div>
                <p className="mt-2 text-[13px] text-forest-100">{beat.name}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function AdsDemo() {
  const variants = [
    { name: 'Version A', hook: 'New serum. Order now.', share: '26%', tone: 'bg-cream/35' },
    { name: 'Version B', hook: 'Tight, dry skin by noon?', share: '74%', tone: 'bg-gold-400' },
  ];
  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-7 p-6 sm:p-10">
      <div className="grid grid-cols-2 gap-4">
        {variants.map((variant, i) => (
          <div key={variant.name} className="rise overflow-hidden rounded-2xl bg-cream text-forest-700" style={at(0.1 + i * 0.15)}>
            <img src="/photos/skincare.webp" alt="" className={`aspect-square w-full object-cover ${i ? 'object-right scale-125' : ''}`} />
            <p className="relative bg-cream p-3 font-serif text-lg leading-tight sm:p-4 sm:text-xl">{variant.hook}</p>
          </div>
        ))}
      </div>
      <div className="space-y-3">
        <p className="text-[15px] text-forest-100">Budget moves to the version bringing inquiries</p>
        {variants.map((variant, i) => (
          <div key={variant.name} className="grid grid-cols-[76px_1fr] items-center gap-3 text-[13px] text-cream">
            {variant.name}
            <div className="h-3 overflow-hidden rounded-full bg-cream/10">
              <div className="h-full" style={{ width: variant.share }}>
                <div className={`grow-x h-full rounded-full ${variant.tone}`} style={at(0.7 + i * 0.2, { '--t': '1.6s' })} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Day of the month (0-based) to the artwork scheduled on it.
const SCHEDULE: Record<number, string> = {
  1: '/portfolio/thumbs/pizza-restaurant.webp',
  5: '/photos/skincare.webp',
  8: '/portfolio/thumbs/dental-clinic.webp',
  10: '/photos/table.webp',
  14: '/portfolio/thumbs/international-skincare.webp',
  17: '/portfolio/thumbs/healthcare-clinic.webp',
  20: '/photos/clinic.webp',
  23: '/portfolio/thumbs/burger-restaurant.webp',
  26: '/portfolio/thumbs/family-hospital.webp',
};

function CalendarDemo() {
  let placed = 0;
  return (
    <div className="absolute inset-0 flex flex-col justify-center p-6 sm:p-10">
      <p className="mb-5 font-serif text-2xl text-cream">Your month, planned ahead</p>
      <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
        {Array.from({ length: 28 }, (_, day) => {
          const image = SCHEDULE[day];
          if (image) placed += 1;
          return (
            <div key={day} className="relative aspect-[4/5] rounded-md bg-cream/10 sm:rounded-lg">
              <span className="absolute left-1.5 top-1 text-[11px] text-forest-100">{day + 1}</span>
              {image && (
                <span className="pop absolute inset-0 overflow-hidden rounded-md sm:rounded-lg" style={at(0.2 + placed * 0.16)}>
                  <img src={image} alt="" className="h-full w-full object-cover" />
                  <span className="absolute bottom-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-gold-400 text-forest-900"><Check size={11} strokeWidth={3} /></span>
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function StrategyDemo() {
  const chat = [
    { mine: false, text: 'Saw your Reel. Do you have a slot on Saturday?' },
    { mine: true, text: 'Yes, 4 pm is free. Shall I hold it for you?' },
    { mine: false, text: 'Please do. See you then.' },
  ];
  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-8 p-6 sm:p-10">
      <ol className="flex items-start justify-between gap-2 text-[13px] text-cream sm:text-sm">
        {['Sees a Reel', 'Visits profile', 'Trusts it', 'Messages you'].map((step, i) => (
          <li key={step} className="relative flex-1 text-center">
            {i > 0 && <span className="grow-x absolute right-[calc(50%+16px)] top-3 h-0.5 w-[calc(100%-32px)] bg-gold-400" style={at(0.1 + i * 0.4, { '--t': '0.4s' })} />}
            <span className="pop mx-auto mb-2 flex h-6 w-6 items-center justify-center rounded-full bg-gold-400" style={at(0.4 * i + 0.4)}>
              {i === 3 ? <MessageCircle size={13} className="text-forest-900" /> : <span className="h-2 w-2 rounded-full bg-forest-900" />}
            </span>
            {step}
          </li>
        ))}
      </ol>
      <div className="flex flex-col gap-3">
        {chat.map((message, i) => (
          <p
            key={message.text}
            className={`rise max-w-[82%] rounded-2xl px-5 py-3.5 text-[15px] leading-snug sm:text-base ${message.mine ? 'self-end rounded-br-md bg-gold-400 text-forest-900' : 'self-start rounded-bl-md bg-cream text-forest-700'}`}
            style={at(2 + i * 0.7)}
          >
            {message.text}
          </p>
        ))}
      </div>
    </div>
  );
}

const DEMOS = [ReelDemo, AdsDemo, CalendarDemo, StrategyDemo];

/** A small illustration of the service at work. Plays once each time it mounts. */
export default function ServiceDemo({ index }: { index: number }) {
  const Demo = DEMOS[index];
  return (
    <div className="relative h-full w-full overflow-hidden rounded-[2rem] bg-forest-700" aria-hidden="true">
      <Demo />
    </div>
  );
}

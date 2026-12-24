import { useEffect, useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { prefersReducedMotion, useInView, useReducedMotion } from '../lib/motion';

const REST = 50;

/** One photo, two posts. Drag the divider to compare. */
export default function BeforeAfter() {
  const box = useRef<HTMLDivElement>(null);
  const seen = useInView(box, { once: true, margin: '0px 0px -35% 0px' });
  const touched = useRef(false);
  const reducedMotion = useReducedMotion();
  const [moved, setSplit] = useState<number | null>(null);
  const split = moved ?? (reducedMotion ? REST : 100);

  // Sweeps from the old post to the new one, then settles in the middle.
  useEffect(() => {
    if (!seen || prefersReducedMotion()) return;
    let frame = 0;
    const begin = performance.now();
    const run = (now: number) => {
      if (touched.current) return;
      const t = Math.min(1, Math.max(0, (now - begin - 400) / 2600));
      const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
      setSplit(t < 0.6 ? 100 - 88 * ease(t / 0.6) : 12 + (REST - 12) * ease((t - 0.6) / 0.4));
      if (t < 1) frame = requestAnimationFrame(run);
    };
    frame = requestAnimationFrame(run);
    return () => cancelAnimationFrame(frame);
  }, [seen]);

  return (
    <figure>
      <div ref={box} className="relative aspect-[4/5] select-none overflow-hidden rounded-[2rem] bg-linen [container-type:inline-size]">
        {/* After */}
        <div className="absolute inset-0" aria-hidden="true">
          <img src="/photos/skincare.webp" alt="" loading="lazy" decoding="async" draggable={false} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-800 via-forest-800/50 via-35% to-transparent" />
          <div className="absolute inset-x-[7%] bottom-[7%] text-cream">
            <p className="font-serif text-[11.5cqw] font-medium leading-[1.02] tracking-[-0.02em]">Tight, dry skin by noon?</p>
            <p className="mt-[3cqw] text-[4cqw] leading-snug text-forest-100">Three drops, morning and night.</p>
            <p className="mt-[5cqw] inline-block rounded-full bg-gold-400 px-[5cqw] py-[2.4cqw] text-[3.8cqw] font-semibold text-forest-900">Message SERUM to order</p>
          </div>
        </div>
        {/* Before: every mistake at once, on purpose */}
        <div className="absolute inset-0" aria-hidden="true" style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}>
          <img src="/photos/skincare.webp" alt="" loading="lazy" decoding="async" draggable={false} className="h-full w-full scale-x-110 object-cover brightness-[0.72] saturate-[1.7] hue-rotate-[-14deg]" />
          <p className="absolute left-[4%] top-[6%] -rotate-6 bg-[#FFE600] px-[3cqw] py-[1cqw] font-[Impact,'Arial_Black',sans-serif] text-[12cqw] leading-none text-[#E4002B]">MEGA SALE!!!</p>
          <p className="absolute right-[4%] top-[24%] rotate-[8deg] rounded-full bg-[#E5007D] px-[4cqw] py-[3cqw] font-['Comic_Sans_MS','Comic_Neue',cursive] text-[6cqw] font-bold text-white">Best Quality</p>
          <p className="absolute left-[5%] top-[46%] bg-[#0057FF] px-[3cqw] py-[1cqw] font-['Times_New_Roman',serif] text-[7cqw] italic text-[#7CFF00]">100% Original Product</p>
          <p className="absolute left-[8%] top-[60%] text-[10cqw] leading-none text-[#FFD400] [text-shadow:0_0_2cqw_#000]">★★★★★</p>
          <p className="absolute right-[5%] top-[71%] -rotate-3 bg-[#00D5E0] px-[3cqw] py-[1.5cqw] font-[Impact,'Arial_Black',sans-serif] text-[8cqw] leading-none text-black">DM FOR PRICE</p>
          <p className="absolute inset-x-0 bottom-0 bg-[#E4002B] py-[2cqw] text-center text-[4.4cqw] font-bold text-white">Call Now!! Hurry Up!! Limited Stock!!</p>
        </div>

        <div className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-cream" style={{ left: `${split}%` }} aria-hidden="true" />
        <input
          type="range"
          min={0}
          max={100}
          value={Math.round(split)}
          onPointerDown={() => { touched.current = true; }}
          onChange={(event) => { touched.current = true; setSplit(Number(event.target.value)); }}
          aria-label="Compare the unplanned post with the planned one"
          aria-valuetext={`${Math.round(split)}% unplanned post, ${100 - Math.round(split)}% planned post`}
          className="peer absolute inset-0 z-10 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-cream text-forest-700 shadow-popular peer-focus-visible:ring-4 peer-focus-visible:ring-gold-500"
          style={{ left: `clamp(32px, ${split}%, calc(100% - 32px))` }}
        >
          <MoveHorizontal size={22} />
        </span>
      </div>
      <figcaption className="mt-4 text-[15px] leading-relaxed text-forest-500">
        Same photo, same product. Drag to compare an unplanned post with a planned one. A sample we made, not client work.
      </figcaption>
    </figure>
  );
}

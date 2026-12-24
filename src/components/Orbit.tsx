import { useEffect, useRef, useState } from 'react';
import { Heart, MessageCircle, Pause, Play, Send } from 'lucide-react';
import { prefersReducedMotion, useInView, useReducedMotion } from '../lib/motion';

const CARDS = [
  'pizza-restaurant',
  'international-skincare',
  'dental-clinic',
  'burger-restaurant',
  'healthcare-clinic',
  'family-hospital',
].map((name) => `/portfolio/thumbs/${name}.webp`);

// Sample scenes. Each Reel ends in an inquiry, which is the point of the work.
const SCENES = [
  { photo: '/photos/table.webp', page: 'Your restaurant', caption: 'Friday table, ready by eight', inquiry: 'Do you have a table for six tonight?' },
  { photo: '/photos/skincare.webp', page: 'Your beauty brand', caption: 'Three drops, morning and night', inquiry: 'Is the serum okay for dry skin?' },
  { photo: '/photos/clinic.webp', page: 'Your clinic', caption: 'What a first visit looks like', inquiry: 'Can I book a check-up on Saturday?' },
];
const SCENE_MS = 5200;

// The ring leans the same way as the swoosh around the N in the official logo.
const TILT = -14 * (Math.PI / 180);

export default function Orbit() {
  const stage = useRef<HTMLDivElement>(null);
  const phone = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLDivElement | null)[]>([]);
  const onScreen = useInView(stage);
  const reducedMotion = useReducedMotion();
  const [choice, setChoice] = useState<boolean | null>(null);
  const paused = choice ?? reducedMotion;
  const [scene, setScene] = useState(0);
  const spin = useRef({ angle: 0.5, velocity: 0, opened: 0, dragging: false, aimX: 0, aimY: 0, leanX: 0, leanY: 0 });
  const running = onScreen && !paused;

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => setScene((current) => (current + 1) % SCENES.length), SCENE_MS);
    return () => clearInterval(timer);
  }, [running]);

  useEffect(() => {
    const node = stage.current;
    if (!node || !onScreen) return;
    const reduced = prefersReducedMotion();
    let width = node.clientWidth;
    let height = node.clientHeight;
    let frame = 0;
    let last = performance.now();
    let lastScroll = window.scrollY;

    const place = () => {
      const state = spin.current;
      const open = 1 - Math.pow(1 - state.opened, 4);
      const rx = Math.min(width * 0.43, 350) * (0.25 + 0.75 * open);
      const ry = height * (0.17 + state.leanY * 0.05) * open;
      const tilt = TILT + state.leanX * 0.1;
      if (phone.current) phone.current.style.transform = `translate(-50%,-50%) perspective(1100px) rotateY(${(state.leanX * 13).toFixed(2)}deg) rotateX(${(-state.leanY * 9).toFixed(2)}deg)`;
      cards.current.forEach((card, i) => {
        if (!card) return;
        const angle = state.angle + (i / CARDS.length) * Math.PI * 2 - (1 - open) * 2.4;
        const x = Math.cos(angle) * rx;
        const y = Math.sin(angle) * ry;
        const near = (Math.sin(angle) + 1) / 2; // 0 at the back, 1 at the front
        const px = x * Math.cos(tilt) - y * Math.sin(tilt);
        const py = x * Math.sin(tilt) + y * Math.cos(tilt) + height * 0.15;
        const scale = 0.56 + near * 0.44;
        card.style.transform = `translate(-50%,-50%) translate3d(${px.toFixed(1)}px,${py.toFixed(1)}px,0) scale(${scale.toFixed(3)}) perspective(900px) rotateY(${(-Math.cos(angle) * 26).toFixed(1)}deg)`;
        card.style.zIndex = near > 0.5 ? String(60 + Math.round(near * 20)) : String(10 + Math.round(near * 20));
        card.style.opacity = String(Math.min(1, open * 1.6));
        (card.lastElementChild as HTMLElement).style.opacity = ((1 - near) * 0.62).toFixed(2);
      });
    };

    if (reduced) {
      spin.current.opened = 1;
      place();
    }

    const tick = (now: number) => {
      const dt = Math.min(now - last, 50) / 1000;
      last = now;
      const state = spin.current;
      state.opened = Math.min(1, state.opened + dt / 1.8);
      const scrolled = window.scrollY - lastScroll;
      lastScroll = window.scrollY;
      const follow = 1 - Math.pow(0.02, dt);
      state.leanX += ((paused ? 0 : state.aimX) - state.leanX) * follow;
      state.leanY += ((paused ? 0 : state.aimY) - state.leanY) * follow;
      if (!paused) state.velocity += scrolled * 0.0035;
      if (!state.dragging) {
        state.angle += (state.velocity + (paused ? 0 : 0.2)) * dt;
        state.velocity *= Math.pow(0.04, dt);
      }
      place();
      frame = requestAnimationFrame(tick);
    };
    if (!reduced) frame = requestAnimationFrame(tick);

    const resize = new ResizeObserver(() => {
      width = node.clientWidth;
      height = node.clientHeight;
      place();
    });
    resize.observe(node);

    // Drag sideways to spin the ring. Vertical swipes still scroll the page.
    let startX = 0;
    const down = (event: PointerEvent) => {
      if ((event.target as HTMLElement).closest('button')) return;
      startX = event.clientX;
      spin.current.dragging = true;
      node.setPointerCapture(event.pointerId);
    };
    const move = (event: PointerEvent) => {
      if (!spin.current.dragging) return;
      const delta = (event.clientX - startX) / (width * 0.4);
      startX = event.clientX;
      spin.current.angle -= delta;
      spin.current.velocity = Math.max(-4, Math.min(4, -delta * 30));
      if (reduced) place();
    };
    const up = () => { spin.current.dragging = false; };
    // The whole scene leans gently towards the mouse.
    const aim = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      spin.current.aimX = (event.clientX / window.innerWidth) * 2 - 1;
      spin.current.aimY = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', aim, { passive: true });
    node.addEventListener('pointerdown', down);
    node.addEventListener('pointermove', move);
    node.addEventListener('pointerup', up);
    node.addEventListener('pointercancel', up);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener('pointermove', aim);
      node.removeEventListener('pointerdown', down);
      node.removeEventListener('pointermove', move);
      node.removeEventListener('pointerup', up);
      node.removeEventListener('pointercancel', up);
    };
  }, [onScreen, paused]);

  const { photo, page, caption, inquiry } = SCENES[scene];

  return (
    <div className="relative">
      <div
        ref={stage}
        className="relative h-[460px] cursor-grab touch-pan-y select-none active:cursor-grabbing sm:h-[600px] lg:h-[680px]"
        role="img"
        aria-label="Illustration: a phone playing a sample Reel and receiving a customer inquiry, circled by six Nexora Media concept campaigns"
      >
        {/* Phone */}
        <div ref={phone} className="absolute left-1/2 top-[44%] z-50 h-[380px] w-[186px] -translate-x-1/2 -translate-y-1/2 rounded-[2rem] bg-forest-900 p-[7px] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.7),inset_0_0_0_1.5px_rgba(211,182,128,0.45)] sm:h-[500px] sm:w-[244px] sm:rounded-[2.5rem] sm:p-2">
          <div className="relative h-full overflow-hidden rounded-[1.6rem] bg-forest-700 sm:rounded-[2rem]">
            <div key={scene} className="fade absolute inset-0">
              <img src={photo} alt="" className="settle h-full w-full object-cover" draggable={false} />
              <div className="absolute inset-0 bg-gradient-to-b from-forest-900/50 via-forest-900/30 to-forest-900/80" />

              <div className="pop absolute inset-x-2.5 top-3 flex items-start gap-2 rounded-2xl bg-cream p-2.5 text-left shadow-elevated sm:inset-x-3 sm:p-3" style={{ '--d': '2s' } as React.CSSProperties}>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-forest-700 text-cream"><MessageCircle size={14} /></span>
                <span className="min-w-0 text-[11px] leading-snug text-forest-700 sm:text-[13px]">
                  <span className="block font-semibold">New inquiry</span>
                  {inquiry}
                </span>
              </div>

              <div className="absolute inset-x-3 top-[33%] text-center font-serif text-[1.35rem] font-semibold leading-[1.1] text-cream [text-shadow:0_2px_18px_rgba(0,0,0,0.55)] sm:text-[1.8rem]">
                {caption.split(' ').map((word, i) => (
                  <span key={i} className="pop mx-[0.12em] inline-block" style={{ '--d': `${0.35 + i * 0.16}s` } as React.CSSProperties}>{word}</span>
                ))}
              </div>

              <div className="absolute bottom-14 right-3 flex flex-col gap-3 text-cream">
                <Heart size={20} /><MessageCircle size={20} /><Send size={20} />
              </div>
              <p className="absolute bottom-6 left-3 text-xs font-semibold text-cream">{page}</p>
            </div>
            <div className="absolute inset-x-3 bottom-3 h-[3px] overflow-hidden rounded-full bg-cream/30">
              <div key={scene} className="grow-x h-full rounded-full bg-gold-400" style={{ '--t': `${SCENE_MS}ms`, animationPlayState: running ? 'running' : 'paused' } as React.CSSProperties} />
            </div>
          </div>
        </div>

        {CARDS.map((src, i) => (
          <div
            key={src}
            ref={(node) => { cards.current[i] = node; }}
            className="absolute left-1/2 top-1/2 w-[128px] overflow-hidden rounded-xl opacity-0 shadow-[0_24px_40px_-16px_rgba(0,0,0,0.65)] will-change-transform sm:w-[178px] sm:rounded-2xl lg:w-[196px]"
          >
            <img src={src} alt="" width={400} height={500} draggable={false} className="block h-auto w-full" />
            <div className="absolute inset-0 bg-forest-900" />
          </div>
        ))}
      </div>

      <div className="relative z-10 mt-8 flex items-center justify-center gap-3 text-[13px] text-forest-100">
        <button
          type="button"
          onClick={() => setChoice(!paused)}
          aria-label={paused ? 'Play animation' : 'Pause animation'}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/25 text-cream transition-colors hover:border-gold-400 hover:text-gold-400"
        >
          {paused ? <Play size={15} /> : <Pause size={15} />}
        </button>
        <span>Our concept campaigns. Drag to spin.</span>
      </div>
    </div>
  );
}

import { useEffect, useState, useSyncExternalStore, type RefObject } from 'react';
import { flushSync } from 'react-dom';

export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const onMotionChange = (update: () => void) => {
  const query = window.matchMedia('(prefers-reduced-motion: reduce)');
  query.addEventListener('change', update);
  return () => query.removeEventListener('change', update);
};

/** For rendering. The prerendered page assumes motion is welcome, as it cannot know. */
export const useReducedMotion = () => useSyncExternalStore(onMotionChange, prefersReducedMotion, () => false);

const clamp = (value: number) => Math.min(1, Math.max(0, value));

/**
 * Reports how far an element has travelled through the viewport, 0 to 1.
 * `from` and `to` are viewport heights: progress is 0 when the element's top
 * reaches `from`, and 1 when its bottom reaches `to`. Only runs while the
 * element is near the screen. Reduced motion jumps straight to the end state.
 */
export function useScrollProgress(
  ref: RefObject<HTMLElement>,
  onProgress: (progress: number) => void,
  from = 0.85,
  to = 0.55
) {
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      onProgress(1);
      return;
    }
    let frame = 0;
    const measure = () => {
      frame = 0;
      const rect = node.getBoundingClientRect();
      const start = window.innerHeight * from;
      const distance = start - window.innerHeight * to + rect.height;
      onProgress(clamp((start - rect.top) / distance));
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        window.removeEventListener('scroll', request);
        if (entry.isIntersecting) window.addEventListener('scroll', request, { passive: true });
        request();
      },
      { rootMargin: '20% 0px' }
    );
    observer.observe(node);
    window.addEventListener('resize', request);
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
      cancelAnimationFrame(frame);
    };
    // onProgress must be stable (a state setter or a useCallback).
  }, [ref, onProgress, from, to]);
}

/** True while the element is on screen. With `once`, stays true after the first time. */
export function useInView(ref: RefObject<HTMLElement>, { once = false, margin = '0px' } = {}) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (!('IntersectionObserver' in window)) {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting && once) observer.disconnect();
      },
      { rootMargin: margin }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [ref, once, margin]);
  return inView;
}

type TransitionDocument = Document & {
  startViewTransition?: (update: () => void) => { finished: Promise<void> };
};

let latest = 0;

/**
 * Applies a state update inside a browser View Transition, so elements glide
 * between their old and new positions. `scope` lands on <html data-vt="…">,
 * which is how index.css decides which elements take part. Browsers without
 * the API, and reduced-motion visitors, get the update straight away.
 */
export function morph(scope: string, update: () => void): Promise<void> {
  const doc = document as TransitionDocument;
  if (!doc.startViewTransition || prefersReducedMotion()) {
    flushSync(update);
    return Promise.resolve();
  }
  const root = document.documentElement;
  const id = ++latest;
  root.dataset.vt = scope;
  const transition = doc.startViewTransition(() => flushSync(update));
  return transition.finished
    .catch(() => undefined)
    .then(() => {
      if (id === latest) delete root.dataset.vt;
    });
}

import { useRef, type CSSProperties, type ReactNode } from 'react';
import { useInView } from '../lib/motion';

export default function Reveal({
  children,
  delay = 0,
  className = '',
  wipe = false,
  instant = false,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  /** Open a picture from its bottom edge instead of fading the whole block up. */
  wipe?: boolean;
  /** Skip the entrance, for items added by a filter that is already animating. */
  instant?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -8% 0px' });

  return (
    <div
      ref={ref}
      className={`reveal ${wipe ? 'reveal-wipe' : ''} ${inView || instant ? 'is-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}

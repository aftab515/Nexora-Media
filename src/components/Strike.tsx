import type { CSSProperties, ReactNode } from 'react';

/** A pen stroke drawn through its text once the surrounding Reveal is visible. */
export default function Strike({ children, delay = 1.1, color = '#B8975A', width = 3, now = false }: {
  children: ReactNode;
  delay?: number;
  color?: string;
  width?: number;
  /** Draw on page load instead of waiting for a parent Reveal. */
  now?: boolean;
}) {
  return (
    <span className={`strike ${now ? 'strike-now' : ''}`} style={{ '--strike-delay': `${delay}s` } as CSSProperties}>
      {children}
      <svg viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true">
        <path d="M1 7 C 22 2, 38 9, 58 4 S 88 6, 99 2" fill="none" stroke={color} strokeWidth={width} vectorEffect="non-scaling-stroke" strokeLinecap="round" />
      </svg>
    </span>
  );
}

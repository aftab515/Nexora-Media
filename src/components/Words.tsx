import { Fragment, useRef, type CSSProperties } from 'react';
import { useInView } from '../lib/motion';

/** Text whose words rise out of a mask when it scrolls into view. */
export default function Words({ text, className = '', start = 0 }: { text: string; className?: string; start?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -8% 0px' });
  return (
    <span ref={ref} className={`words ${inView ? 'is-visible' : ''} ${className}`}>
      {text.split(' ').map((word, i) => (
        <Fragment key={i}>
          {i > 0 && ' '}
          <span>
            <span style={{ '--i': i + start } as CSSProperties}>{word}</span>
          </span>
        </Fragment>
      ))}
    </span>
  );
}

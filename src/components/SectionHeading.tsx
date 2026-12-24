import Reveal from './Reveal';
import Words from './Words';

export default function SectionHeading({
  title,
  subtitle,
  light = false,
  className = '',
}: {
  title: string;
  subtitle?: string;
  light?: boolean;
  className?: string;
}) {
  return (
    <div className={`grid gap-x-12 gap-y-5 lg:grid-cols-[1.25fr_1fr] lg:items-end ${className}`}>
      <h2 className={`title ${light ? 'text-cream' : 'text-forest-700'}`}>
        <Words text={title} />
      </h2>
      {subtitle && (
        <Reveal delay={150}>
          <p className={`max-w-xl text-[17px] leading-relaxed ${light ? 'text-forest-100' : 'text-forest-500'}`}>
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  );
}

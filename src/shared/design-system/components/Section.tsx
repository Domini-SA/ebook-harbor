import type { ReactNode } from 'react';

import { cn } from '../cn';
import { Eyebrow } from './Eyebrow';
import { Reveal } from './Reveal';

export const container = 'mx-auto w-full max-w-[90rem] px-5 md:px-10 lg:px-20';

type Tone = 'deep' | 'night' | 'mist';

export function Section({
  id,
  tone = 'deep',
  eyebrow,
  title,
  intro,
  children,
  className,
}: {
  id?: string;
  tone?: Tone;
  eyebrow?: string;
  title?: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  const light = tone === 'mist';
  return (
    <section
      id={id}
      className={cn(
        { deep: 'bg-deep text-white', night: 'bg-night text-white', mist: 'bg-mist text-ink' }[tone],
        'py-16 md:py-24',
        className,
      )}
      aria-labelledby={id && title ? `${id}-title` : undefined}
    >
      <div className={container}>
        {eyebrow && (
          <Reveal>
            <Eyebrow className={light ? 'text-deep' : 'text-line'}>{eyebrow}</Eyebrow>
          </Reveal>
        )}
        {title && (
          <Reveal
            as="h2"
            i={1}
            id={id ? `${id}-title` : undefined}
            className={cn('mt-4 max-w-[60rem] display text-display-l', light && 'text-deep')}
          >
            {title}
          </Reveal>
        )}
        {intro && (
          <Reveal
            as="p"
            i={2}
            className={cn('mt-5 max-w-[44rem] text-body-l', light ? 'text-ink-muted' : 'text-on-deep-muted')}
          >
            {intro}
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}

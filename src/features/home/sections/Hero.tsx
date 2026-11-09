import { motion, useReducedMotion } from 'motion/react';

import { cta, DISCLAIMER, hero, nav, PRICE_A11Y, stickyBar } from '@/shared/content';
import { Books, ButtonLink, cn, container } from '@/shared/design-system';
import { duration, easing, lineTransition } from '@/shared/motion/tokens';
import { Link } from '@/shared/router';

/*
 * Desktop (lg+): composição de proporção fixa 1280×700 em container query — título, traço e foto escalam juntos,
 * então o traço desenhado encontra o traço da própria foto (que entra a 54% da altura dela) sempre no mesmo ponto.
 * Abaixo de lg: coluna única, sem o traço estendido. Texto e CTA não animam (LCP); só o traço se desenha, uma vez.
 */
export function Hero() {
  const reduce = useReducedMotion();
  return (
    <section id="top" aria-labelledby="hero-title" className="overflow-hidden bg-deep text-white">
      <div className={cn(container, 'pt-6 md:pt-10 lg:pt-4')}>
        <div className="relative lg:@container lg:aspect-[1280/700]">
          <h1
            id="hero-title"
            className="display text-display-xl lg:absolute lg:top-[1.5cqw] lg:left-0 lg:text-[7.1cqw] lg:leading-[0.98]"
          >
            {hero.title.map((t) => (
              <span key={t} className="block whitespace-nowrap">
                {t}
              </span>
            ))}
          </h1>

          <svg
            aria-hidden
            viewBox="0 0 1280 700"
            className="pointer-events-none absolute inset-0 z-10 hidden size-full overflow-visible lg:block"
          >
            <motion.path
              d="M-40 318 C 160 296, 360 298, 540 332 S 760 420, 822 419"
              fill="none"
              stroke="var(--color-line)"
              strokeWidth={22}
              strokeLinecap="round"
              initial={reduce ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={lineTransition(0.2)}
            />
          </svg>

          <div className="relative z-20 mt-8 lg:absolute lg:top-[33cqw] lg:left-0 lg:mt-0 lg:w-[46cqw]">
            <p className="max-w-[30rem] text-body-l">{hero.body}</p>
            <ButtonLink href="/checkout" className="mt-6 w-full sm:w-auto">
              {cta}
            </ButtonLink>
            <p className="mt-4 text-body-s">{hero.meta}</p>
            <p className="mt-8 max-w-[34rem] text-[0.8125rem] leading-relaxed text-on-deep-muted">
              {DISCLAIMER} If you need support now, go to{' '}
              <Link href={nav.help.href} className="font-bold text-white underline underline-offset-2">
                Find help
              </Link>
              .
            </p>
          </div>

          <div className="relative mx-auto mt-10 aspect-[720/920] w-full max-w-[26rem] lg:absolute lg:right-0 lg:bottom-0 lg:mt-0 lg:w-[37cqw] lg:max-w-none">
            <img
              src="/img/hero-person.webp"
              srcSet="/img/hero-person-480.webp 480w, /img/hero-person.webp 720w"
              sizes="(min-width: 75rem) 37vw, 90vw"
              width={720}
              height={920}
              alt={hero.photoAlt}
              fetchPriority="high"
              className="absolute inset-0 size-full object-cover"
            />
            <motion.div
              className="absolute bottom-[3%] left-[2%] w-[62%] lg:left-[-14%]"
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: duration.slow, ease: easing.calm, delay: 1.1 }}
            >
              <Books />
            </motion.div>
            <span className="absolute top-3 right-3 rounded-sm bg-night/80 px-2 py-1 label text-[0.625rem] text-sky">
              {hero.photoNote}
            </span>
          </div>
        </div>
      </div>

      {/* Mobile: CTA no primeiro viewport; a sticky bar assume quando o hero sai da tela. */}
      <div className="border-t border-sky/25 bg-night md:hidden">
        <div className={cn(container, 'flex items-center justify-between gap-4 py-2.5')}>
          <p className="display text-[1.5rem] leading-none" aria-label={PRICE_A11Y}>
            {stickyBar.price}
          </p>
          <ButtonLink href="/checkout" className="min-h-12 px-6">
            {stickyBar.cta}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

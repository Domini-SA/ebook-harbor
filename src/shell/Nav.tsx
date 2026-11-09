import { useMotionValueEvent, useScroll } from 'motion/react';
import { useState } from 'react';

import { nav } from '@/shared/content';
import { cn, container } from '@/shared/design-system';
import { Link, usePathname } from '@/shared/router';

// "Find help" fica visível em todas as telas e tamanhos (04: link para /help sempre à mão).
export function Nav() {
  const path = usePathname();
  const onHome = path === '/';
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 12));

  const link =
    'relative inline-flex min-h-11 items-center text-body-s font-medium after:absolute after:bottom-2 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:rounded-full after:bg-line after:transition-transform after:duration-(--motion-duration-fast) hover:after:scale-x-100';

  return (
    <header
      className={cn(
        'sticky top-0 z-50 bg-deep text-white transition-shadow duration-(--motion-duration-base)',
        scrolled && 'shadow-[0_1px_0_rgb(191_208_255/0.25)]',
      )}
    >
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-line focus:px-4 focus:py-2 focus:text-ink"
      >
        {nav.skip}
      </a>
      <div className={cn(container, 'flex items-center justify-between gap-6 py-3 md:py-5')}>
        <Link
          href="/"
          className="inline-flex min-h-11 items-center display text-[1.125rem] md:text-[1.25rem]"
          aria-label={`${nav.brand} — home`}
        >
          {nav.brand}
        </Link>
        <nav aria-label="Main">
          <ul className="flex items-center gap-7 md:gap-10">
            {nav.links.map((l) => (
              <li key={l.href} className="hidden md:block">
                <a href={onHome ? l.href : `/${l.href}`} className={link}>
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <Link href={nav.help.href} className={link}>
                {nav.help.label}
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

import { motion, useInView, useReducedMotion } from 'motion/react';
import { useRef } from 'react';

import { PRODUCT, PRODUCT_SUB } from '@/shared/content';
import { lineTransition } from '@/shared/motion/tokens';

import { cn } from '../cn';

/**
 * O traço amarelo (assinatura da direção A): desenha-se uma vez, em 1,2 s, e fica parado.
 * Reduced motion: aparece completo. `d` em coordenadas do viewBox 1000×100.
 */
export function AnchorLine({
  d = 'M0 62 C 160 40, 340 34, 520 46 S 830 82, 1000 58',
  delay = 0.2,
  width = 9,
  onView,
  className,
}: {
  d?: string;
  delay?: number;
  width?: number;
  onView?: boolean;
  className?: string;
}) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  const play = !onView || inView;
  return (
    <svg
      ref={ref}
      aria-hidden
      viewBox="0 0 1000 100"
      preserveAspectRatio="none"
      className={cn('pointer-events-none overflow-visible text-line', className)}
    >
      <motion.path
        d={d}
        fill="none"
        stroke="currentColor"
        strokeWidth={width}
        strokeLinecap="round"
        initial={reduce ? false : { pathLength: 0 }}
        animate={play ? { pathLength: 1 } : undefined}
        transition={lineTransition(delay)}
      />
    </svg>
  );
}

/** Os dois livros em vetor: o Guide (branco) e o Workbook (amarelo). Sem imagem gerada. */
export function Books({ className }: { className?: string }) {
  return (
    <div className={cn('@container relative aspect-[1.05/1]', className)} aria-hidden>
      <div className="absolute top-[4%] right-0 flex h-[86%] w-[50%] flex-col rounded-sm bg-line p-[7%] shadow-book">
        <p className="display text-[5.8cqw] leading-[1.05] text-ink">
          The
          <br />
          Workbook
        </p>
      </div>
      <div className="absolute top-[10%] left-0 flex h-[90%] w-[56%] flex-col rounded-sm border-l-[6px] border-sky bg-white p-[7%] shadow-book">
        <p className="display text-[9.6cqw] leading-[1] text-deep">{PRODUCT}</p>
        <p className="mt-[8%] text-[4.6cqw] leading-snug font-medium text-deep">{PRODUCT_SUB}</p>
        <svg viewBox="0 0 100 12" preserveAspectRatio="none" className="mt-auto h-[6%] w-full text-line">
          <path
            d="M2 8 C 25 2, 45 11, 65 6 S 90 3, 98 6"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
}

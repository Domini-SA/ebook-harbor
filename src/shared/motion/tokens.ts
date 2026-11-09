import type { Transition, Variants } from 'motion/react';

// Valores em segundos. Motion calmo: nada salta, nada repete.
export const duration = {
  fast: 0.16,
  base: 0.32,
  slow: 0.6,
  line: 1.2, // o traço do hero se desenha uma vez
  reduced: 0.12,
} as const;

export const easing = {
  calm: [0.25, 0.1, 0.25, 1],
  line: [0.45, 0, 0.2, 1],
  out: 'easeOut',
  linear: 'linear',
} as const satisfies Record<string, Transition['ease']>;

export const lineTransition = (delay = 0.2): Transition => ({ duration: duration.line, ease: easing.line, delay });

export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  shown: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: duration.slow, ease: easing.calm, delay: i * 0.08 },
  }),
};

export const pageVariants: Variants = {
  hidden: { opacity: 0 },
  shown: { opacity: 1, transition: { duration: duration.base, ease: easing.calm } },
  exit: { opacity: 0, transition: { duration: duration.reduced, ease: easing.linear } },
};

export const cascade: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};
export const cascadeItem: Variants = {
  hidden: { opacity: 0, y: 10 },
  shown: { opacity: 1, y: 0, transition: { duration: duration.slow, ease: easing.calm } },
};

export const libraryList: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.06 } },
};
export const libraryItem: Variants = {
  hidden: { opacity: 0, y: 8 },
  shown: { opacity: 1, y: 0, transition: { duration: duration.base, ease: easing.calm } },
};

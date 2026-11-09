import type { ReactNode } from 'react';

import { cn } from '../cn';

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn('label text-line', className)}>{children}</p>;
}

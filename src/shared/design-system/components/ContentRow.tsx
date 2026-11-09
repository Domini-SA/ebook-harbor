import type { ReactNode } from 'react';

import { cn } from '../cn';

export function ContentRow({
  title,
  sub,
  format,
  action,
  className,
}: {
  title: string;
  sub: string;
  format: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-sky/40 py-5',
        className,
      )}
    >
      <div className="min-w-0">
        <h3 className="text-heading-s font-bold">{title}</h3>
        <p className="mt-1 text-body-s text-on-deep-muted">{sub}</p>
      </div>
      <div className="flex items-center gap-4">
        <span className="label text-sky">{format}</span>
        {action}
      </div>
    </div>
  );
}

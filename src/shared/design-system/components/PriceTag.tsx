import { PRICE, PRICE_A11Y, pricing } from '@/shared/content';

import { cn } from '../cn';

export function PriceTag({ className }: { className?: string }) {
  return (
    <div className={cn('rounded-md bg-white p-7 text-ink', className)}>
      <p className="label text-deep">{pricing.tagLabel}</p>
      <p className="mt-3 display text-price text-deep" aria-label={PRICE_A11Y}>
        {PRICE}
      </p>
      <p className="mt-3 text-body-s text-ink-muted">{pricing.tagSub}</p>
    </div>
  );
}

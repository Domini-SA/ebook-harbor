import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useMemo, useState } from 'react';

import { checkout, DISCLAIMER, PRICE_CENTS, PRODUCT, PRODUCT_SUB } from '@/shared/content';
import { Books, Button, cn, container } from '@/shared/design-system';
import { duration, easing } from '@/shared/motion/tokens';
import { Link } from '@/shared/router';

import { newOrderRef, saveOrder, startCheckout } from './api';

// Checkout de uma etapa (02): o cartão é digitado na página hospedada do provedor; o retorno é /thanks?ref=….
export function CheckoutPage() {
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const ref = useMemo(() => newOrderRef(), []);
  const reduce = useReducedMotion();

  const pay = async () => {
    if (sending) return;
    setSending(true);
    setError('');
    saveOrder(ref);
    try {
      window.location.href = await startCheckout(ref);
    } catch {
      setError(checkout.error);
      setSending(false);
    }
  };

  return (
    <main id="content" className={cn(container, 'min-h-[calc(100svh-4rem)] pt-8 pb-20 md:pt-14')}>
      <div className="mx-auto grid max-w-[60rem] items-center gap-10 md:grid-cols-[minmax(0,1fr)_16rem]">
        <div>
          <Link href="/" className="inline-flex min-h-11 items-center text-body-s underline-offset-4 hover:underline">
            {checkout.back}
          </Link>
          <motion.div
            className="mt-3 rounded-md bg-white p-6 text-ink md:p-8"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: duration.base, ease: easing.calm }}
          >
            <h1 className="label text-deep">{checkout.brand}</h1>
            <div className="mt-4 flex items-baseline justify-between gap-4">
              <div>
                <p className="display text-heading-s text-deep">{PRODUCT}</p>
                <p className="text-body-s text-ink-muted">{PRODUCT_SUB} · guide + workbook</p>
              </div>
              <p className="text-heading-s font-bold whitespace-nowrap">{PRICE_CENTS}</p>
            </div>
            <p className="mt-3 text-body-s text-ink-muted">
              {checkout.order} <span className="font-bold text-ink tabular-nums">{ref}</span>
            </p>
            <p className="mt-4 text-body-m">{checkout.body}</p>

            <AnimatePresence>
              {error && (
                <motion.p
                  role="alert"
                  className="mt-5 overflow-hidden rounded-sm border-l-4 border-error bg-mist px-4 py-3 text-body-s font-bold text-error"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: duration.base, ease: easing.calm }}
                >
                  {error}
                </motion.p>
              )}
            </AnimatePresence>

            <Button onClick={pay} disabled={sending} aria-busy={sending} className="mt-6 w-full">
              {sending ? (
                <>
                  <motion.span
                    aria-hidden
                    className="size-4 rounded-full border-2 border-ink/25 border-t-ink"
                    animate={reduce ? undefined : { rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 0.9, ease: 'linear' }}
                  />
                  {/* Texto além do spinner: com reduced motion o spinner fica parado. */}
                  <span role="status">{checkout.opening}</span>
                </>
              ) : (
                checkout.pay
              )}
            </Button>

            <p className="mt-4 text-body-s text-ink-muted">
              {checkout.terms[0]}
              <Link href="/legal/terms" className="underline underline-offset-4 hover:text-ink">
                {checkout.terms[1]}
              </Link>
              {checkout.terms[2]}
              <Link href="/legal/refund" className="underline underline-offset-4 hover:text-ink">
                {checkout.terms[3]}
              </Link>
              {checkout.terms[4]}
            </p>
            <p className="mt-3 text-body-s text-ink-muted">{DISCLAIMER}</p>
          </motion.div>
        </div>
        <Books className="mx-auto hidden w-full max-w-[16rem] md:block" />
      </div>
    </main>
  );
}

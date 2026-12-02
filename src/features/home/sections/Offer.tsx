import { useState } from 'react';

import harborDuskImg from '@/assets/photos/harbor-dusk.jpg';
import { cta, DISCLAIMER, faq, finalCta, pricing } from '@/shared/content';
import { AnchorLine, ButtonLink, cn, container, FaqItem, PriceTag, Reveal, Section } from '@/shared/design-system';

export function Pricing() {
  return (
    <Section id="price" tone="night" eyebrow={pricing.eyebrow} title={pricing.title}>
      <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-center">
        <Reveal i={2} className="md:w-[20rem] md:shrink-0">
          <PriceTag />
        </Reveal>
        <Reveal i={3} className="max-w-[32rem]">
          <ButtonLink href="/checkout" className="w-full sm:w-auto">
            {cta}
          </ButtonLink>
          <p className="mt-5 text-body-m">{pricing.refund}</p>
          <p className="mt-3 text-body-s text-on-deep-muted">{DISCLAIMER}</p>
        </Reveal>
      </div>
    </Section>
  );
}

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Section id="faq" tone="mist" eyebrow={faq.eyebrow} title={faq.title}>
      <Reveal i={2} className="mt-6 max-w-[48rem]">
        {faq.items.map((it, i) => (
          <FaqItem key={it.q} q={it.q} a={it.a} open={open === i} onToggle={() => setOpen(open === i ? null : i)} />
        ))}
      </Reveal>
    </Section>
  );
}

export function FinalCta() {
  return (
    <section id="final" aria-labelledby="final-title" className="relative isolate overflow-hidden bg-deep text-white">
      <img
        src={harborDuskImg}
        width={1800}
        height={1350}
        alt=""
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-10 size-full object-cover object-[50%_40%] opacity-45"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-deep via-deep/80 to-deep/30" />
      <div className={cn(container, 'py-16 md:py-24')}>
        <Reveal as="h2" id="final-title" className="max-w-[48rem] display text-display-l">
          {finalCta.title}
        </Reveal>
        <AnchorLine
          onView
          width={36}
          className="mt-2 h-[50px] w-full max-w-[40rem]"
          d="M0 40 C 200 10, 420 80, 640 40 S 900 20, 1000 50"
        />
        <Reveal as="p" i={1} className="mt-4 text-body-l text-on-deep-muted">
          {finalCta.body}
        </Reveal>
        <Reveal i={2} className="mt-8">
          <ButtonLink href="/checkout">{cta}</ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}

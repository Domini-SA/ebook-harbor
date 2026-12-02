import { motion } from 'motion/react';

import rainWindowImg from '@/assets/photos/rain-window.jpg';
import teaWindowImg from '@/assets/photos/tea-window.jpg';
import workbookHandsImg from '@/assets/photos/workbook-hands.jpg';
import writingLogImg from '@/assets/photos/writing-log.jpg';
import { author, how, inside, isnt, signs } from '@/shared/content';
import { AnchorLine, cn, Reveal, Section } from '@/shared/design-system';
import { revealVariants } from '@/shared/motion/tokens';

export function Signs() {
  return (
    <Section id="signs" tone="mist" eyebrow={signs.eyebrow} title={signs.title}>
      <ul className="mt-10 grid gap-4 md:grid-cols-2">
        {signs.items.map((t, i) => (
          <motion.li
            key={t}
            className="rounded-md bg-white px-6 py-5 text-heading-s font-bold text-deep"
            variants={revealVariants}
            custom={i}
            initial="hidden"
            whileInView="shown"
            viewport={{ once: true, amount: 0.5 }}
          >
            {t}
          </motion.li>
        ))}
      </ul>
      <Reveal i={2} className="mt-4 overflow-hidden rounded-md">
        <img
          src={rainWindowImg}
          width={1024}
          height={683}
          alt={signs.photoAlt}
          loading="lazy"
          decoding="async"
          className="aspect-[3/2] w-full object-cover md:aspect-[3/1]"
        />
      </Reveal>
      <Reveal as="p" i={2} className="mt-6 max-w-[44rem] text-body-m text-ink-muted">
        {signs.note}
      </Reveal>
    </Section>
  );
}

export function Inside() {
  const card = (name: string, format: string, items: string[], light: boolean, i: number) => (
    <Reveal i={i} className={cn('rounded-md p-7 md:p-9', light ? 'bg-white text-deep' : 'bg-line text-ink')}>
      <p className="label">{format}</p>
      <h3 className="mt-3 display text-display-m">{name}</h3>
      <ul className="mt-6 space-y-3">
        {items.map((t) => (
          <li key={t} className="flex gap-3 text-body-m">
            <span aria-hidden className="mt-[0.6em] h-0.5 w-4 shrink-0 rounded-full bg-current" />
            {t}
          </li>
        ))}
      </ul>
    </Reveal>
  );
  return (
    <Section id="inside" eyebrow={inside.eyebrow} title={inside.title}>
      <Reveal i={2} className="mt-10 overflow-hidden rounded-md">
        <img
          src={workbookHandsImg}
          width={1024}
          height={683}
          alt={inside.photoAlt}
          loading="lazy"
          decoding="async"
          className="aspect-[3/2] w-full object-cover md:aspect-[5/2] md:object-[50%_45%]"
        />
      </Reveal>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {card(inside.guide.name, inside.guide.format, inside.guide.items, true, 2)}
        {card(inside.workbook.name, inside.workbook.format, inside.workbook.items, false, 3)}
      </div>
    </Section>
  );
}

export function How() {
  return (
    <Section id="how" tone="night" eyebrow={how.eyebrow} title={how.title}>
      <div className="relative mt-12">
        <AnchorLine
          onView
          width={30}
          className="absolute top-3 left-0 hidden h-[40px] w-full lg:block"
          d="M0 50 C 250 20, 500 80, 750 40 S 950 50, 1000 50"
        />
        <ol className="relative grid gap-8 md:grid-cols-2 lg:grid-cols-4 lg:pt-20">
          {how.steps.map((s, i) => (
            <Reveal as="li" key={s.n} i={i}>
              <p className="display text-display-m text-line">{s.n}</p>
              <h3 className="mt-3 text-heading-s font-bold">{s.title}</h3>
              <p className="mt-2 text-body-m text-on-deep-muted">{s.body}</p>
            </Reveal>
          ))}
        </ol>
        <Reveal i={2} className="mt-12 overflow-hidden rounded-md">
          <img
            src={writingLogImg}
            width={1500}
            height={1000}
            alt={how.photoAlt}
            loading="lazy"
            decoding="async"
            className="aspect-[3/2] w-full object-cover md:aspect-[5/2] md:object-[50%_60%]"
          />
        </Reveal>
      </div>
    </Section>
  );
}

export function IsIsnt() {
  const col = (title: string, items: string[], yes: boolean, i: number) => (
    <Reveal i={i} className="rounded-md bg-white p-7">
      <h3 className="text-heading-s font-bold text-deep">{title}</h3>
      <ul className="mt-4 space-y-2.5">
        {items.map((t) => (
          <li key={t} className="flex gap-3 text-body-m text-ink">
            <span aria-hidden className={cn('font-bold', yes ? 'text-deep' : 'text-error')}>
              {yes ? '✓' : '×'}
            </span>
            <span>
              <span className="sr-only">{yes ? 'It is: ' : 'It isn’t: '}</span>
              {t}
            </span>
          </li>
        ))}
      </ul>
    </Reveal>
  );
  return (
    <Section id="what-it-is" tone="mist" title={isnt.title}>
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-[0.8fr_1fr_1fr]">
        <Reveal i={1} className="relative overflow-hidden rounded-md md:col-span-2 lg:col-span-1 lg:min-h-[18rem]">
          <img
            src={teaWindowImg}
            width={1050}
            height={1400}
            alt={isnt.photoAlt}
            loading="lazy"
            decoding="async"
            className="aspect-[4/3] w-full object-cover object-[50%_60%] md:aspect-[5/2] lg:absolute lg:inset-0 lg:aspect-auto lg:size-full"
          />
        </Reveal>
        {col(isnt.is.title, isnt.is.items, true, 2)}
        {col(isnt.not.title, isnt.not.items, false, 3)}
      </div>
      <p className="mt-6 text-body-s text-ink-muted">{isnt.source}</p>
    </Section>
  );
}

// Sem foto inventada do autor: só o nome, a bio e a revisão clínica pendente.
export function Author() {
  return (
    <Section id="author" eyebrow={author.eyebrow} title={author.name}>
      <Reveal as="p" i={2} className="mt-5 max-w-[44rem] text-body-l text-on-deep-muted">
        {author.bio}
      </Reveal>
      <Reveal as="p" i={3} className="mt-4 text-body-s font-bold text-line">
        {author.review}
      </Reveal>
    </Section>
  );
}

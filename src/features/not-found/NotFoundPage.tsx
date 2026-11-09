import { notFound } from '@/shared/content';
import { AnchorLine, ButtonLink, Eyebrow, ShortPage } from '@/shared/design-system';

export function NotFoundPage() {
  return (
    <ShortPage>
      <ShortPage.Item>
        <Eyebrow>{notFound.eyebrow}</Eyebrow>
      </ShortPage.Item>
      <ShortPage.Item as="h1" className="mt-4 display text-display-l">
        {notFound.title}
      </ShortPage.Item>
      <AnchorLine
        width={36}
        delay={0.2}
        className="mt-1 h-[44px] w-full max-w-[30rem]"
        d="M0 30 C 200 70, 400 10, 600 50 S 900 90, 1000 60"
      />
      <ShortPage.Item as="p" className="mt-4 text-body-l text-on-deep-muted">
        {notFound.body}
      </ShortPage.Item>
      <ShortPage.Item className="mt-8 flex flex-col gap-4 sm:flex-row">
        <ButtonLink href="/">{notFound.home}</ButtonLink>
        <ButtonLink href="/help" variant="secondary">
          {notFound.help}
        </ButtonLink>
      </ShortPage.Item>
    </ShortPage>
  );
}

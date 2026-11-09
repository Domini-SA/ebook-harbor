import { help } from '@/shared/content';
import { Eyebrow, ShortPage } from '@/shared/design-system';

// Página de ajuda sem nenhuma venda: sem CTA de compra, sem preço.
export function HelpPage() {
  return (
    <ShortPage>
      <div className="max-w-[52rem]">
        <ShortPage.Item>
          <Eyebrow>{help.eyebrow}</Eyebrow>
        </ShortPage.Item>
        <ShortPage.Item as="h1" className="mt-4 display text-display-l">
          {help.title}
        </ShortPage.Item>
        <ShortPage.Item as="p" className="mt-5 text-body-l">
          {help.body}
        </ShortPage.Item>
        <ShortPage.Item as="ul" className="mt-8 grid gap-4 md:grid-cols-2">
          {help.lines.map((l) => (
            <li key={l.country} className="rounded-md bg-white p-6 text-ink">
              <p className="label text-deep">{l.country}</p>
              <p className="mt-2 text-heading-s font-bold text-deep">{l.line}</p>
              <p className="mt-2 text-body-s text-ink-muted">Emergency: {l.emergency}</p>
            </li>
          ))}
        </ShortPage.Item>
        <ShortPage.Item as="p" className="mt-6 text-body-m">
          <a href={help.elsewhereHref} rel="noopener" className="font-bold text-line underline underline-offset-4">
            {help.elsewhere}
          </a>
        </ShortPage.Item>
        <ShortPage.Item
          as="p"
          className="mt-8 max-w-[44rem] border-t border-sky/30 pt-6 text-body-m text-on-deep-muted"
        >
          {help.professional}
        </ShortPage.Item>
      </div>
    </ShortPage>
  );
}

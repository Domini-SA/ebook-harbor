import type { ButtonHTMLAttributes, ReactNode } from 'react';

import { Link } from '@/shared/router';

import { cn } from '../cn';

type Variant = 'primary' | 'secondary' | 'secondary-light';
type Size = 'md' | 'sm';

const base =
  'inline-flex items-center justify-center gap-2 rounded-sm text-center font-sans font-bold whitespace-nowrap select-none transition-[background-color,color,border-color,box-shadow] duration-(--motion-duration-fast) ease-(--motion-ease-calm) focus-visible:outline-3 focus-visible:outline-offset-3 disabled:pointer-events-none';

const sizes: Record<Size, string> = {
  md: 'min-h-14 px-7 text-button',
  sm: 'min-h-11 px-5 text-body-s',
};

// Primary: o amarelo do traço com texto em tinta. Secondary: contorno, para fundo azul ou claro.
const variants: Record<Variant, string> = {
  primary: 'bg-line text-ink hover:shadow-[inset_0_-4px_0_rgb(11_22_64/0.25)] disabled:opacity-60',
  secondary: 'border-2 border-white text-white hover:bg-white hover:text-deep',
  'secondary-light': 'border-2 border-deep text-deep hover:bg-deep hover:text-white',
};

type Common = { variant?: Variant; size?: Size; className?: string; children: ReactNode };

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  ...rest
}: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type="button" className={cn(base, sizes[size], variants[variant], className)} {...rest} />;
}

export function ButtonLink({
  variant = 'primary',
  size = 'md',
  className,
  href,
  children,
  ...rest
}: Common & { href: string; target?: string; rel?: string; 'aria-label'?: string; onClick?: () => void }) {
  return (
    <Link href={href} className={cn(base, sizes[size], variants[variant], className)} {...rest}>
      {children}
    </Link>
  );
}

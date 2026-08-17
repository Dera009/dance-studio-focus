import type { ComponentPropsWithoutRef } from 'react'
import clsx from 'clsx'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'

type ButtonProps = ComponentPropsWithoutRef<'a'> & {
  variant?: ButtonVariant
}

const base =
  'inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors duration-300 whitespace-nowrap'

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-focus-500 text-ink hover:bg-focus-400 active:bg-focus-600',
  secondary:
    'border border-bone/30 text-bone hover:border-bone hover:bg-bone/5',
  ghost: 'text-bone/80 hover:text-focus-400',
}

export function Button({ variant = 'primary', className, ...props }: ButtonProps) {
  return <a className={clsx(base, variants[variant], className)} {...props} />
}

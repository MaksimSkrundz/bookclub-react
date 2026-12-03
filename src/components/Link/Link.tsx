import type { ComponentPropsWithoutRef } from 'react'
import { cx } from '../../utils/helperFunctions'

export type LinkVariant =
  | 'text'
  | 'nav'
  | 'plain'
  | 'button'
  | 'button-outline'
  | 'button-light'
  | 'button-outline-light'

// Наследуем все обычные атрибуты <a> (href, onClick, aria-*) и добавляем свои
interface LinkProps extends ComponentPropsWithoutRef<'a'> {
  variant?: LinkVariant
  external?: boolean
}

const VARIANTS: Record<LinkVariant, string> = {
  text: 'font-semibold text-brand underline-offset-4 hover:underline dark:text-teal-300',
  nav: 'inline-flex w-full items-center rounded-full px-4 py-2 font-medium transition hover:bg-paper-soft active:scale-95 dark:hover:bg-night-soft lg:w-auto',
  plain: 'inline-flex items-center',
  // Ссылки, оформленные как кнопки
  button:
    'inline-flex items-center justify-center gap-2 rounded-full border-2 px-6 py-3 font-semibold transition duration-150 active:scale-95 border-transparent bg-brand text-white hover:bg-brand-dark',
  'button-outline':
    'inline-flex items-center justify-center gap-2 rounded-full border-2 px-4 py-2 font-semibold transition duration-150 active:scale-95 border-brand text-brand hover:bg-brand hover:text-white dark:border-teal-300 dark:text-teal-300 dark:hover:bg-teal-300 dark:hover:text-night',
  'button-light':
    'inline-flex items-center justify-center rounded-full border-2 px-6 py-3 font-semibold transition duration-150 active:scale-95 border-transparent bg-white text-teal-900 hover:bg-teal-50',
  'button-outline-light':
    'inline-flex items-center justify-center rounded-full border-2 px-6 py-3 font-semibold transition duration-150 active:scale-95 border-white/60 text-white hover:bg-white/15',
}

export function Link({ variant = 'text', external = false, className, children, ...rest }: LinkProps) {
  // Внешние ссылки открываем в новой вкладке; rel защищает от доступа к window.opener
  const externalProps = external ? { target: '_blank', rel: 'noopener noreferrer' } : {}
  return (
    <a className={cx(VARIANTS[variant], className)} {...externalProps} {...rest}>
      {children}
    </a>
  )
}

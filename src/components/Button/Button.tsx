import type { ComponentPropsWithoutRef } from 'react'
import { Icon, type IconName } from '../Icon'
import { cx } from '../../utils/helperFunctions'

export type ButtonVariant = 'primary' | 'outline' | 'ghost'
export type ButtonSize = 'md' | 'sm' | 'icon'

interface ButtonProps extends ComponentPropsWithoutRef<'button'> {
  variant?: ButtonVariant
  size?: ButtonSize
  icon?: IconName
}

const BASE =
  'inline-flex items-center justify-center gap-2 rounded-full border-2 font-semibold transition duration-150 ' +
  'cursor:pointer active:translate-y-px active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 ' +
  'focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-55 disabled:active:scale-100'

const VARIANTS: Record<ButtonVariant, string> = {
  primary: 'border-transparent bg-brand text-white hover:bg-brand-dark',
  outline:
    'border-slate-900/20 bg-transparent text-slate-800 hover:bg-paper-soft dark:border-white/25 dark:text-slate-100 dark:hover:bg-night-soft',
  ghost:
    'border-transparent bg-transparent text-slate-500 hover:bg-paper-soft dark:text-slate-400 dark:hover:bg-night-soft',
}

const SIZES: Record<ButtonSize, string> = {
  md: 'px-6 py-3',
  sm: 'px-4 py-2 text-sm',
  icon: 'size-11 p-0',
}

export function Button({
  variant = 'primary',
  size = 'md',
  icon,
  type = 'button', // по умолчанию не отправляет форму
  className,
  children,
  ...rest
}: ButtonProps) {
  return (
    <button type={type} className={cx(BASE, VARIANTS[variant], SIZES[size], className)} {...rest}>
      {icon && <Icon name={icon} size={size === 'icon' ? 24 : 18} />}
      {children}
    </button>
  )
}

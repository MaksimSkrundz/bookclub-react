import type { ReactNode } from 'react'
import { cx } from '../../utils/helperFunctions'

export type TextVariant = 'body' | 'muted' | 'lead'

interface TextProps {
  variant?: TextVariant
  as?: 'p' | 'span'
  children: ReactNode
  className?: string
}

const VARIANTS: Record<TextVariant, string> = {
  body: '',
  muted: 'text-slate-500 dark:text-slate-400',
  lead: 'text-lg text-slate-500 dark:text-slate-400',
}

export function Text({ variant = 'body', as: Tag = 'p', children, className }: TextProps) {
  return <Tag className={cx(VARIANTS[variant], className)}>{children}</Tag>
}

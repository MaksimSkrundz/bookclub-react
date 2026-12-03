import type { ReactNode } from 'react'
import { cx } from '../../utils/helperFunctions'

export type TitleLevel = 1 | 2 | 3

interface TitleProps {
  level?: TitleLevel
  children: ReactNode
  className?: string
  id?: string // нужен, чтобы связать раздел с заголовком (aria-labelledby)
}

const SIZES: Record<TitleLevel, string> = {
  1: 'text-3xl sm:text-4xl',
  2: 'text-2xl sm:text-3xl',
  3: 'text-lg',
}

export function Title({ level = 2, children, className, id }: TitleProps) {
  // Тег выбирается по уровню: level=1 даёт <h1>, level=2 даёт <h2> и т. д.
  const Tag = `h${level}` as const
  return (
    <Tag id={id} className={cx('font-serif font-bold leading-tight', SIZES[level], className)}>
      {children}
    </Tag>
  )
}

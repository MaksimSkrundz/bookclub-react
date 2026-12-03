import type { ReactNode } from 'react'
import type { DisplayStatus } from '../../types/appTypes'
import { CARD_BOX } from '../../utils/classNames'
import { cx } from '../../utils/helperFunctions'

// Цвет верхней полосы карточки по статусу книги
const ACCENTS: Record<DisplayStatus, string> = {
  available: 'border-t-4 border-t-green-500 dark:border-t-green-500',
  reserved: 'border-t-4 border-t-amber-500 dark:border-t-amber-500',
  onhands: 'border-t-4 border-t-red-500 dark:border-t-red-500',
  mine: 'border-t-4 border-t-blue-500 dark:border-t-blue-500',
}

interface CardProps {
  as?: 'article' | 'section' | 'div' // какой HTML-тег использовать
  accent?: DisplayStatus // если задан, сверху рисуется цветная полоса
  children: ReactNode
  className?: string
}

// Универсальная карточка: рамка, фон, тень
export function Card({ as: Tag = 'div', accent, children, className }: CardProps) {
  return <Tag className={cx(CARD_BOX, accent && ACCENTS[accent], className)}>{children}</Tag>
}

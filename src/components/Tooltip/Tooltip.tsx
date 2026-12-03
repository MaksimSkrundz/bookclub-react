import { useId } from 'react'
import type { ReactNode } from 'react'
import { cx } from '../../utils/helperFunctions'
import styles from './Tooltip.module.scss'

export type TooltipPosition = 'top' | 'bottom'

interface TooltipProps {
  text: string
  position?: TooltipPosition
  children: ReactNode
}

export function Tooltip({ text, position = 'top', children }: TooltipProps) {
  // useId даёт уникальный id, чтобы связать подсказку с элементом через aria-describedby
  const id = useId()
  return (
    <span className={styles.wrapper} aria-describedby={id}>
      {children}
      <span id={id} role="tooltip" className={cx(styles.bubble, styles[position])}>
        {text}
      </span>
    </span>
  )
}

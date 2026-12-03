import type { ReactNode } from 'react'
import { cx } from '../../utils/helperFunctions'

// Основное содержимое страницы (тег <main>). id нужен для ссылки «К содержимому»
export function Main({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <main id="content" className={cx('min-w-0 space-y-10', className)}>
      {children}
    </main>
  )
}

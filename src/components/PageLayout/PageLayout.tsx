import type { ReactNode } from 'react'
import { CONTAINER } from '../../utils/classNames'
import { cx } from '../../utils/helperFunctions'

interface PageLayoutProps {
  children: ReactNode // основное содержимое (<Main>)
  aside?: ReactNode // боковая колонка (<Aside>), необязательна
}

// Раскладка страницы: одна колонка, а с боковой панелью на экранах от lg две колонки
export function PageLayout({ children, aside }: PageLayoutProps) {
  return (
    <div className={cx(CONTAINER, 'grid gap-8 py-8', aside ? 'lg:grid-cols-[minmax(0,1fr)_300px]' : undefined)}>
      {children}
      {aside}
    </div>
  )
}

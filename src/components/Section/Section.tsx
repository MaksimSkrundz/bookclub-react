import { useId } from 'react'
import type { ReactNode } from 'react'
import { Title } from '../Title'
import type { TitleLevel } from '../Title'

interface SectionProps {
  title?: string
  titleLevel?: TitleLevel
  children: ReactNode
  className?: string
}

// Раздел страницы: тег <section> с заголовком, связанным через aria-labelledby
export function Section({ title, titleLevel = 2, children, className }: SectionProps) {
  const titleId = useId() // уникальный id для заголовка
  return (
    <section aria-labelledby={title ? titleId : undefined} className={className}>
      {title && (
        <Title level={titleLevel} id={titleId} className="mb-4">
          {title}
        </Title>
      )}
      {children}
    </section>
  )
}

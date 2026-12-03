import type { ReactNode } from 'react'

// Боковая колонка (тег <aside>). На широких экранах «прилипает» к верху при прокрутке
export function Aside({ label, children }: { label: string; children: ReactNode }) {
  return (
    <aside aria-label={label} className="space-y-5 self-start lg:sticky lg:top-24">
      {children}
    </aside>
  )
}

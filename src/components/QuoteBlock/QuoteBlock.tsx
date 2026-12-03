import { useState } from 'react'
import { Button } from '../Button'
import { Text } from '../Text'
import { QUOTES } from '../../data/quotes'

// Цитата из книги со сменой по кнопке. Оформлена как <aside>: это дополнение к странице
export function QuoteBlock() {
  // При открытии страницы показываем случайную цитату
  const [index, setIndex] = useState(() => Math.floor(Math.random() * QUOTES.length))
  const quote = QUOTES[index]

  // Берём следующую цитату по кругу
  const next = () => setIndex((current) => (current + 1) % QUOTES.length)

  return (
    <aside
      aria-label="Цитата"
      className="rounded-3xl border border-slate-900/10 bg-teal-50 p-6 text-center dark:border-white/10 dark:bg-night-card sm:p-10"
    >
      <figure className="mx-auto flex max-w-3xl flex-col items-center gap-3">
        <blockquote>
          <p className="font-serif text-xl italic sm:text-2xl lg:text-3xl">{quote.text}</p>
        </blockquote>
        <figcaption>
          <Text variant="muted" as="span">{quote.from}</Text>
        </figcaption>
        <Button variant="outline" size="sm" onClick={next} className="mt-2">Другая цитата</Button>
      </figure>
    </aside>
  )
}

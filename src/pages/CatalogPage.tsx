import { useMemo, useState } from 'react'
import { Aside } from '../components/Aside'
import { Badge } from '../components/Badge'
import { BookCard } from '../components/BookCard'
import { BookingList } from '../components/BookingList'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { FilterForm } from '../components/FilterForm'
import { Main } from '../components/Main'
import { PageLayout } from '../components/PageLayout'
import { Section } from '../components/Section'
import { Text } from '../components/Text'
import { Title } from '../components/Title'
import { DEFAULT_FILTER } from '../data/filterDefaults'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { bookService } from '../services/BookService'
import type { BookFilter } from '../types/bookTypes'

// Каталог: фильтры, сетка книг, боковая колонка с бронями и легендой
export function CatalogPage() {
  useDocumentTitle('Каталог')
  const [filter, setFilter] = useState<BookFilter>(DEFAULT_FILTER)

  // Список пересчитывается только при изменении фильтра
  const books = useMemo(() => bookService.filter(filter), [filter])
  const genres = useMemo(() => bookService.getGenres(), [])
  const reset = () => setFilter(DEFAULT_FILTER)

  return (
    <PageLayout
      aside={
        <Aside label="Брони и обозначения">
          <BookingList />
          <Card as="section">
            <Title level={3} className="mb-3 text-xl">Цвета на карточках</Title>
            <ul className="space-y-2">
              <li><Badge status="available" /></li>
              <li><Badge status="reserved" /></li>
              <li><Badge status="onhands" /></li>
              <li><Badge status="mine" /></li>
            </ul>
          </Card>
        </Aside>
      }
    >
      <Main>
        <header>
          <Title level={1}>Каталог</Title>
          <Text variant="lead" className="mt-2 max-w-2xl">
            Книги, которые сейчас обсуждает клуб. Нажмите на карточку, чтобы узнать больше.
          </Text>
        </header>

        <FilterForm filter={filter} genres={genres} resultCount={books.length} onChange={setFilter} onReset={reset} />

        <Section>
          {books.length > 0 ? (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-3">
              {books.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          ) : (
            // Пустое состояние: ничего не нашлось
            <div className="py-12 text-center">
              <Title level={3} className="mb-1 text-xl">Ничего не нашлось</Title>
              <Text variant="muted" className="mb-4">Попробуйте изменить запрос или сбросить фильтры.</Text>
              <Button onClick={reset}>Сбросить фильтры</Button>
            </div>
          )}
        </Section>
      </Main>
    </PageLayout>
  )
}

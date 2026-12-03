import { Aside } from '../components/Aside'
import { Badge } from '../components/Badge'
import { BookActionButton } from '../components/BookActionButton'
import { BookCard } from '../components/BookCard'
import { BookingList } from '../components/BookingList'
import { Card } from '../components/Card'
import { Image } from '../components/Image'
import { Link } from '../components/Link'
import { Main } from '../components/Main'
import { PageLayout } from '../components/PageLayout'
import { Section } from '../components/Section'
import { Text } from '../components/Text'
import { Title } from '../components/Title'
import { useBookings } from '../hooks/useBookings'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { bookService } from '../services/BookService'
import { getDisplayStatus, isInQueue } from '../utils/bookStatus'
import { formatPages } from '../utils/formatters'

// Страница одной книги. id берётся из адреса: #/book/master
export function BookPage({ bookId }: { bookId?: string }) {
  const { bookings } = useBookings()
  const book = bookId ? bookService.getById(bookId) : undefined
  useDocumentTitle(book ? book.title : 'Книга не найдена')

  // Книги с таким id нет: показываем сообщение и ссылку на каталог
  if (!book) {
    return (
      <PageLayout>
        <Main>
          <Title level={1}>Книга не найдена</Title>
          <Text>Такой книги нет в каталоге. Вернитесь и выберите другую.</Text>
          <Link href="#/catalog" variant="button">В каталог</Link>
        </Main>
      </PageLayout>
    )
  }

  const status = getDisplayStatus(book, bookings)
  const queued = book.status === 'onhands' && isInQueue(book.id, bookings)
  const similar = bookService.getSimilar(book)
  // Характеристики книги выводим списком из пар «название — значение»
  const specs: [string, string][] = [
    ['Год выхода', String(book.year)],
    ['Жанр', book.genre],
    ['Страна', book.country],
    ['Объём', formatPages(book.pages)],
  ]

  return (
    <PageLayout
      aside={
        <Aside label="Брони и часы работы">
          <BookingList />
          <Card as="section">
            <Title level={3} className="mb-2 text-xl">Часы работы</Title>
            <Text variant="muted" className="mb-4">Вторник–воскресенье, 11:00–20:00. Понедельник — выходной.</Text>
            <Link href="#/catalog" variant="text">← Вернуться в каталог</Link>
          </Card>
        </Aside>
      }
    >
      <Main>
        <p>
          <Link href="#/catalog" variant="text">← Каталог</Link>
        </p>
        <Card as="article" accent={status} className="grid gap-6 sm:grid-cols-[220px_1fr] sm:p-8 md:grid-cols-[280px_1fr]">
          <Image src={book.cover} alt={`Обложка книги «${book.title}»`} ratio="cover" className="rounded-xl shadow-md" loading="eager" />
          <div className="flex flex-col items-start gap-3">
            <Badge status={status} note={queued ? 'вы в очереди' : undefined} />
            <Title level={1}>{book.title}</Title>
            <Text variant="lead">{book.author}</Text>
            <dl className="grid w-full grid-cols-2 gap-3">
              {specs.map(([name, value]) => (
                <div key={name} className="rounded-xl bg-paper-soft p-3 dark:bg-night-soft">
                  <dt className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">{name}</dt>
                  <dd className="font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
            <Text>{book.summary}</Text>
            <div className="mt-2 flex flex-wrap gap-3">
              <BookActionButton book={book} status={status} size="md" />
              <Link href="#/catalog" variant="button-outline">Весь каталог</Link>
            </div>
          </div>
        </Card>

        <Section title="История создания">
          <div className="max-w-3xl space-y-3">
            {book.history.map((paragraph) => (
              <Text key={paragraph}>{paragraph}</Text>
            ))}
          </div>
        </Section>

        <Section title="Об авторе">
          <Text className="max-w-3xl">{book.authorBio}</Text>
        </Section>

        <Section title="Интересные факты">
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {book.facts.map((fact) => (
              <li key={fact}>
                <Card className="h-full">{fact}</Card>
              </li>
            ))}
          </ul>
        </Section>

        {similar.length > 0 && (
          <Section title="Что ещё почитать">
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
              {similar.map((item) => (
                <BookCard key={item.id} book={item} />
              ))}
            </div>
          </Section>
        )}
      </Main>
    </PageLayout>
  )
}

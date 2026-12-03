import { Aside } from '../components/Aside'
import { Badge } from '../components/Badge'
import { BookActionButton } from '../components/BookActionButton'
import { BookCard } from '../components/BookCard'
import { Card } from '../components/Card'
import { Icon } from '../components/Icon'
import { Image } from '../components/Image'
import { Link } from '../components/Link'
import { Main } from '../components/Main'
import { PageLayout } from '../components/PageLayout'
import { QuoteBlock } from '../components/QuoteBlock'
import { Section } from '../components/Section'
import { Text } from '../components/Text'
import { Title } from '../components/Title'
import { FEATURES } from '../data/features'
import { useBookings } from '../hooks/useBookings'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { bookService } from '../services/BookService'
import { GRADIENT } from '../utils/classNames'
import { getDisplayStatus } from '../utils/bookStatus'
import { BookingList } from '../components/BookingList'

// Главная страница: приветствие, книга месяца, новинки, цитата и приглашение вступить
export function HomePage() {
  useDocumentTitle('Главная')
  const { bookings } = useBookings()
  const monthBook = bookService.getBookOfMonth()
  const freshBooks = bookService.getNew()

  return (
    <PageLayout
      aside={
        <Aside label="Ваши брони">
          <BookingList />
        </Aside>
      }
    >
      <Main>
        {/* Приветственный блок */}
        <section aria-labelledby="hero-title" className={`rounded-3xl p-6 shadow-lg sm:p-10 lg:p-14 ${GRADIENT}`}>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-teal-200">Книжный клуб · Ожешко, 22</p>
          <Title level={1} id="hero-title" className="lg:text-5xl">Книжный клуб «Закладка»</Title>
          <p className="mt-4 max-w-2xl text-base text-teal-50/90 sm:text-lg">
            Небольшая библиотека и встречи раз в две недели. Приходите с книгой или за книгой: выберите издание
            на сайте и забронируйте его заранее.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="#/catalog" variant="button-light">Открыть каталог</Link>
            <Link href="#/join" variant="button-outline-light">Вступить в клуб</Link>
          </div>
        </section>

        {/* Книга месяца */}
        {monthBook && (
          <Section title="Книга месяца">
            <Card as="article" accent={getDisplayStatus(monthBook, bookings)} className="grid gap-6 sm:grid-cols-[180px_1fr] sm:p-6 lg:grid-cols-[220px_1fr]">
              <a href={`#/book/${monthBook.id}`} tabIndex={-1} aria-hidden="true">
                <Image src={monthBook.cover} alt={`Обложка книги «${monthBook.title}»`} ratio="cover" className="rounded-xl shadow-md" />
              </a>
              <div className="flex flex-col items-start gap-2">
                <Badge status={getDisplayStatus(monthBook, bookings)} />
                <Title level={3} className="text-2xl">{monthBook.title}</Title>
                <Text variant="muted">{monthBook.author}</Text>
                <Text>{monthBook.summary}</Text>
                <div className="mt-2 flex flex-wrap gap-3">
                  <Link href={`#/book/${monthBook.id}`} variant="button" className="px-4 py-2 text-sm">Подробнее о книге</Link>
                  <BookActionButton book={monthBook} status={getDisplayStatus(monthBook, bookings)} />
                </div>
              </div>
            </Card>
          </Section>
        )}

        {/* Новые поступления */}
        <Section title="Новые поступления">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {freshBooks.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
          <p className="mt-4"><Link href="#/catalog">Весь каталог →</Link></p>
        </Section>

        {/* Чем живёт клуб */}
        <Section title="Чем живёт клуб">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature) => (
              <Card as="article" key={feature.title}>
                <div className="mb-3 grid size-12 place-items-center rounded-xl bg-teal-50 text-brand dark:bg-night-soft dark:text-teal-300">
                  <Icon name={feature.icon} />
                </div>
                <Title level={3}>{feature.title}</Title>
                <Text>{feature.text}</Text>
              </Card>
            ))}
          </div>
        </Section>

        <QuoteBlock />
      </Main>
    </PageLayout>
  )
}

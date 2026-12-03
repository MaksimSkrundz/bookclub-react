import { Badge } from '../components/Badge'
import { BookActionButton } from '../components/BookActionButton'
import { BookCard } from '../components/BookCard'
import { Card } from '../components/Card'
import { Carousel } from '../components/Carousel'
import { Image } from '../components/Image'
import { Link } from '../components/Link'
import { Main } from '../components/Main'
import { PageLayout } from '../components/PageLayout'
import { QuoteBlock } from '../components/QuoteBlock'
import { Text } from '../components/Text'
import { Title } from '../components/Title'
import { FEATURES } from '../data/features'
import { useBookings } from '../hooks/useBookings'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { bookService } from '../services/BookService'
import { getDisplayStatus, isInQueue } from '../utils/bookStatus'
import { CONTAINER, GRADIENT } from '../utils/classNames'
import { cx } from '../utils/helperFunctions'

// Главная страница: приветствие, карусель, книга месяца, новинки, цитата и приглашение
export function HomePage() {
  useDocumentTitle('Главная')
  const { bookings } = useBookings()
  const monthBook = bookService.getBookOfMonth()
  const freshBooks = bookService.getNew(3)
  const monthStatus = monthBook ? getDisplayStatus(monthBook, bookings) : undefined
  const monthQueued = monthBook ? monthBook.status === 'onhands' && isInQueue(monthBook.id, bookings) : false

  return (
    <div>
      <div className={cx(CONTAINER, 'pt-6')}>
        {/* Приветственный блок */}
        <section aria-labelledby="hero-title" className={`rounded-3xl p-6 shadow-lg sm:p-10 lg:p-16 ${GRADIENT}`}>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-teal-200">Книжный клуб · Ожешко, 22</p>
          <Title level={1} id="hero-title" className="lg:text-6xl">Книжный клуб «Закладка»</Title>
          <p className="mt-4 max-w-2xl text-base text-teal-50/90 sm:text-lg">
            Небольшая библиотека и встречи раз в две недели. Приходите с книгой или за книгой: выберите издание
            на сайте и забронируйте его заранее.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="#/catalog" variant="button-light">Открыть каталог</Link>
            <Link href="#/join" variant="button-outline-light">Вступить в клуб</Link>
          </div>
        </section>
      </div>

      <div className={cx(CONTAINER, 'pt-8')}>
        <Carousel />
      </div>

      <PageLayout>
        <Main>
          {/* Книга месяца */}
          {monthBook && monthStatus && (
            <section>
              <p className="mb-1 text-sm font-semibold uppercase tracking-widest text-brand dark:text-teal-300">
                Читаем сейчас
              </p>
              <Title level={2} className="mb-4">Книга месяца</Title>
              <Card
                as="article"
                accent={monthStatus}
                className="grid gap-6 sm:grid-cols-[180px_1fr] sm:p-6 lg:grid-cols-[220px_1fr]"
              >
                <a href={`#/book/${monthBook.id}`} tabIndex={-1} aria-hidden="true">
                  <Image
                    src={monthBook.cover}
                    alt={`Обложка книги «${monthBook.title}»`}
                    ratio="cover"
                    className="rounded-xl shadow-md"
                  />
                </a>
                <div className="flex flex-col items-start gap-2">
                  <Badge status={monthStatus} note={monthQueued ? 'вы в очереди' : undefined} />
                  <Title level={3} className="text-2xl">{monthBook.title}</Title>
                  <Text variant="muted">{monthBook.author}</Text>
                  <Text>{monthBook.summary} Читаем до встречи 5 ноября.</Text>
                  <div className="mt-2 flex flex-wrap gap-3">
                    <Link
                      href={`#/book/${monthBook.id}`}
                      variant="button-outline"
                      className="px-4 py-2 text-sm"
                    >
                      Подробнее о книге
                    </Link>
                    <BookActionButton book={monthBook} status={monthStatus} />
                  </div>
                </div>
              </Card>
            </section>
          )}

          {/* Новые поступления */}
          <section>
            <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
              <Title level={2}>Новые поступления</Title>
              <Link href="#/catalog">Весь каталог →</Link>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {freshBooks.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          </section>

          {/* Чем живёт клуб */}
          <section>
            <Title level={2} className="mb-4">Чем живёт клуб</Title>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map((feature) => (
                <Card as="article" key={feature.title} className="transition hover:-translate-y-1 hover:shadow-lg">
                  <div className="mb-3 grid size-12 place-items-center rounded-xl bg-teal-50 text-2xl dark:bg-night-soft" aria-hidden="true">
                    {feature.emoji}
                  </div>
                  <Title level={3} className="mb-1">{feature.title}</Title>
                  <Text>{feature.text}</Text>
                </Card>
              ))}
            </div>
          </section>

          <QuoteBlock />

          {/* Приглашение вступить */}
          <section className={`rounded-3xl p-8 text-center shadow-lg sm:p-12 ${GRADIENT}`}>
            <Title level={2} className="text-white">Присоединяйтесь</Title>
            <p className="mx-auto mt-3 max-w-xl text-teal-50/90">
              Членство бесплатное. Оставьте заявку, и мы напишем вам в течение двух дней.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link href="#/join" variant="button-light">Вступить в клуб</Link>
              <Link href="#/about" variant="button-outline-light">Узнать больше</Link>
            </div>
          </section>
        </Main>
      </PageLayout>
    </div>
  )
}

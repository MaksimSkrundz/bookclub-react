import { Badge } from '../Badge'
import { BookActionButton } from '../BookActionButton'
import { Card } from '../Card'
import { Image } from '../Image'
import { Link } from '../Link'
import { Text } from '../Text'
import { Title } from '../Title'
import { useBookings } from '../../hooks/useBookings'
import type { Book } from '../../models/Book'
import { getDisplayStatus, isInQueue } from '../../utils/bookStatus'

// Карточка книги для сетки каталога
export function BookCard({ book }: { book: Book }) {
  const { bookings } = useBookings()
  const status = getDisplayStatus(book, bookings)
  const queued = book.status === 'onhands' && isInQueue(book.id, bookings)
  const href = `#/book/${encodeURIComponent(book.id)}`

  return (
    <Card
      as="article"
      accent={status}
      className="relative flex flex-row overflow-hidden p-0 transition duration-200 hover:-translate-y-1 hover:shadow-lg sm:flex-col"
    >
      {book.isNew && (
        <span className="absolute right-3 top-3 z-10 hidden rounded-full bg-orange-600 px-3 py-1 text-xs font-bold text-white shadow sm:block">
          Новинка
        </span>
      )}
      <div className="w-32 shrink-0 p-3 pr-0 sm:w-auto sm:pb-0 sm:pr-3">
        <a href={href} tabIndex={-1} aria-hidden="true">
          <Image src={book.cover} alt={`Обложка книги «${book.title}»`} ratio="cover" className="rounded-xl shadow-md" />
        </a>
      </div>
      <div className="flex min-w-0 flex-1 flex-col items-start gap-1.5 p-3 sm:p-4">
        <div className="flex flex-wrap items-center gap-1.5">
          <Badge status={status} note={queued ? 'вы в очереди' : undefined} />
          {book.isNew && (
            <span className="rounded-full bg-orange-600 px-3 py-1 text-xs font-bold text-white sm:hidden">
              Новинка
            </span>
          )}
        </div>
        <Title level={3} className="text-lg leading-snug">
          <Link href={href} variant="plain" className="hover:text-brand hover:underline dark:hover:text-teal-300">
            {book.title}
          </Link>
        </Title>
        <Text variant="muted" className="text-sm">
          {book.author} · {book.year}
        </Text>
        <Text className="line-clamp-2 text-sm text-slate-600 dark:text-slate-300">{book.summary}</Text>
        <div className="mt-auto pt-2">
          <BookActionButton book={book} status={status} />
        </div>
      </div>
    </Card>
  )
}

import { Badge } from '../Badge'
import { BookActionButton } from '../BookActionButton'
import { Card } from '../Card'
import { Image } from '../Image'
import { Link } from '../Link'
import { Text } from '../Text'
import { Title } from '../Title'
import { useBookings } from '../../hooks/useBookings'
import type { Book } from '../../models/Book'
import { getDisplayStatus } from '../../utils/bookStatus'

// Карточка книги для сетки каталога
export function BookCard({ book }: { book: Book }) {
  const { bookings } = useBookings()
  const status = getDisplayStatus(book, bookings)
  const href = `#/book/${encodeURIComponent(book.id)}`

  return (
    <Card as="article" accent={status} className="relative flex flex-col overflow-hidden p-0 transition duration-200 hover:-translate-y-1 hover:shadow-lg">
      {book.isNew && (
        <span className="absolute right-3 top-3 z-10 rounded-full bg-orange-600 px-3 py-1 text-xs font-bold text-white shadow">
          Новинка
        </span>
      )}
      <div className="p-3 pb-0">
        <a href={href} tabIndex={-1} aria-hidden="true">
          <Image src={book.cover} alt={`Обложка книги «${book.title}»`} ratio="cover" className="rounded-xl shadow-md" />
        </a>
      </div>
      <div className="flex flex-1 flex-col items-start gap-1.5 p-4">
        <Badge status={status} />
        <Title level={3} className="leading-snug">
          <Link href={href} variant="plain" className="hover:text-brand hover:underline dark:hover:text-teal-300">
            {book.title}
          </Link>
        </Title>
        <Text variant="muted" className="text-sm">{book.author}</Text>
        <Text className="text-sm">{book.year} · {book.genre}</Text>
        <div className="mt-auto pt-2">
          <BookActionButton book={book} status={status} />
        </div>
      </div>
    </Card>
  )
}

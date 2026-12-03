import { Button } from '../Button'
import { Card } from '../Card'
import { Link } from '../Link'
import { Text } from '../Text'
import { Title } from '../Title'
import { useBookings } from '../../hooks/useBookings'
import { bookService } from '../../services/BookService'
import { formatDate } from '../../utils/formatters'

// Блок «Мои брони» для боковой колонки
export function BookingList() {
  const { bookings, cancel } = useBookings()

  return (
    <Card as="section">
      <Title level={3} className="mb-3 text-xl">Мои брони</Title>
      {bookings.length === 0 ? (
        <Text variant="muted">Пока пусто. Выберите книгу и забронируйте её.</Text>
      ) : (
        <ul className="divide-y divide-slate-900/10 dark:divide-white/10">
          {bookings.map((booking) => {
            const book = bookService.getById(booking.bookId)
            if (!book) return null // книга могла быть удалена из каталога
            return (
              <li key={booking.bookId} className="flex items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <Link href={`#/book/${encodeURIComponent(book.id)}`}>{book.title}</Link>
                  <span className="block text-sm text-slate-500 dark:text-slate-400">
                    Заберите: {formatDate(booking.date)}
                  </span>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  icon="close"
                  onClick={() => cancel(book.id)}
                  aria-label={`Отменить бронь: ${book.title}`}
                  className="px-2"
                />
              </li>
            )
          })}
        </ul>
      )}
    </Card>
  )
}

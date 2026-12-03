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
  // Сначала показываем самые свежие записи
  const sorted = [...bookings].sort((a, b) => b.createdAt - a.createdAt)

  return (
    <Card as="section">
      <Title level={3} className="mb-3 text-xl">Мои брони</Title>
      {sorted.length === 0 ? (
        <Text variant="muted">Пока пусто. Выберите книгу и забронируйте её.</Text>
      ) : (
        <ul className="divide-y divide-slate-900/10 dark:divide-white/10">
          {sorted.map((booking) => {
            const book = bookService.getById(booking.bookId)
            if (!book) return null // книга могла быть удалена из каталога
            const info = booking.type === 'queue' ? 'Вы в очереди' : `Заберите: ${formatDate(booking.date)}`
            return (
              <li key={`${booking.bookId}-${booking.type}`} className="flex items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <Link href={`#/book/${encodeURIComponent(book.id)}`}>{book.title}</Link>
                  <span className="block text-sm text-slate-500 dark:text-slate-400">{info}</span>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  icon="close"
                  onClick={() => cancel(book.id, booking.type)}
                  aria-label={`Отменить: ${book.title}`}
                  className="size-8 shrink-0"
                />
              </li>
            )
          })}
        </ul>
      )}
    </Card>
  )
}

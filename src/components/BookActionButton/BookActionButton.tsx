import { Button } from '../Button'
import { useBookings } from '../../hooks/useBookings'
import type { Book } from '../../models/Book'
import type { DisplayStatus } from '../../types/appTypes'
import type { ButtonSize } from '../Button'
import { isInQueue } from '../../utils/bookStatus'

interface BookActionButtonProps {
  book: Book
  status: DisplayStatus
  size?: ButtonSize
}

// Кнопка действия зависит от статуса книги
export function BookActionButton({ book, status, size = 'sm' }: BookActionButtonProps) {
  const { openDialog, cancel, bookings } = useBookings()

  switch (status) {
    case 'available':
      return (
        <Button size={size} onClick={() => openDialog(book, 'reserve')}>
          Забронировать
        </Button>
      )
    case 'mine':
      return (
        <Button size={size} variant="outline" onClick={() => cancel(book.id, 'reserve')}>
          Отменить бронь
        </Button>
      )
    case 'reserved':
      return (
        <Button size={size} disabled>
          Недоступна
        </Button>
      )
    case 'onhands': {
      if (isInQueue(book.id, bookings)) {
        return (
          <Button size={size} variant="outline" onClick={() => cancel(book.id, 'queue')}>
            Выйти из очереди
          </Button>
        )
      }
      return (
        <Button size={size} variant="outline" onClick={() => openDialog(book, 'queue')}>
          Встать в очередь
        </Button>
      )
    }
  }
}

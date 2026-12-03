import { Button } from '../Button'
import { useBookings } from '../../hooks/useBookings'
import type { Book } from '../../models/Book'
import type { DisplayStatus } from '../../types/appTypes'
import type { ButtonSize } from '../Button'

interface BookActionButtonProps {
  book: Book
  status: DisplayStatus
  size?: ButtonSize
}

// Кнопка действия зависит от статуса книги
export function BookActionButton({ book, status, size = 'sm' }: BookActionButtonProps) {
  const { openDialog, cancel } = useBookings()

  switch (status) {
    case 'available':
      return <Button size={size} onClick={() => openDialog(book)}>Забронировать</Button>
    case 'mine':
      return <Button size={size} variant="outline" onClick={() => cancel(book.id)}>Отменить бронь</Button>
    case 'reserved':
      return <Button size={size} disabled>Недоступна</Button>
    default:
      return <Button size={size} disabled>На руках</Button>
  }
}

import type { Book } from '../models/Book'
import type { Booking, DisplayStatus } from '../types/appTypes'
import type { BookStatus } from '../types/bookTypes'

// Бронь на дату: старые записи без поля type тоже считаем бронью
function isReservation(booking: Booking): boolean {
  return booking.type !== 'queue'
}

// Статус, который видит посетитель.
// Если книга свободна и её забронировал этот посетитель, показываем «mine»
export function getDisplayStatus(book: Book, bookings: Booking[]): DisplayStatus {
  const isMine = bookings.some((booking) => booking.bookId === book.id && isReservation(booking))
  return book.status === 'available' && isMine ? 'mine' : book.status
}

// Стоит ли посетитель в очереди на эту книгу
export function isInQueue(bookId: string, bookings: Booking[]): boolean {
  return bookings.some((booking) => booking.bookId === bookId && booking.type === 'queue')
}

// Группа статуса для фильтра: «забронирована вами» попадает в «забронированы»
export function getStatusGroup(book: Book, bookings: Booking[]): BookStatus {
  const status = getDisplayStatus(book, bookings)
  return status === 'mine' ? 'reserved' : status
}

import type { Book } from '../models/Book'
import type { Booking, DisplayStatus } from '../types/appTypes'

// Статус, который видит посетитель.
// Если книга свободна и её забронировал этот посетитель, показываем «mine»
export function getDisplayStatus(book: Book, bookings: Booking[]): DisplayStatus {
  const isMine = bookings.some((booking) => booking.bookId === book.id)
  return book.status === 'available' && isMine ? 'mine' : book.status
}

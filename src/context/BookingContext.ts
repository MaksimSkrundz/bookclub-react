import { createContext } from 'react'
import type { Book } from '../models/Book'
import type { Booking, BookingType } from '../types/appTypes'

export interface BookingContextValue {
  bookings: Booking[] // все активные брони и очереди посетителя
  reserve: (booking: Booking) => void // создать бронь или встать в очередь
  cancel: (bookId: string, type: BookingType) => void // отменить бронь или выйти из очереди
  dialogBook: Book | null // книга, для которой открыто окно
  dialogMode: BookingType // что именно открыто: бронь или очередь
  openDialog: (book: Book, mode?: BookingType) => void
  closeDialog: () => void
  visitorName: string // имя, которое посетитель вводил в прошлый раз
  saveName: (name: string) => void
  toast: string | null // текст всплывающего уведомления
  showToast: (text: string) => void
}

export const BookingContext = createContext<BookingContextValue | null>(null)

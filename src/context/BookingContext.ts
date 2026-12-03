import { createContext } from 'react'
import type { Book } from '../models/Book'
import type { Booking } from '../types/appTypes'

export interface BookingContextValue {
  bookings: Booking[] // все брони посетителя
  reserve: (booking: Booking) => void // создать бронь
  cancel: (bookId: string) => void // отменить бронь
  dialogBook: Book | null // книга, для которой открыто окно бронирования
  openDialog: (book: Book) => void
  closeDialog: () => void
}

export const BookingContext = createContext<BookingContextValue | null>(null)

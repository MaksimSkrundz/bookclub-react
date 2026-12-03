import { useState } from 'react'
import type { ReactNode } from 'react'
import { BookingContext } from './BookingContext'
import type { BookingContextValue } from './BookingContext'
import { ReserveDialog } from '../components/ReserveDialog'
import { useLocalStorage } from '../hooks/useLocalStorage'
import type { Book } from '../models/Book'
import type { Booking } from '../types/appTypes'

// Хранит брони (с сохранением в localStorage) и состояние окна бронирования.
// Само окно рисуется здесь один раз и доступно на любой странице
export function BookingProvider({ children }: { children: ReactNode }) {
  const [bookings, setBookings] = useLocalStorage<Booking[]>('bookclub:bookings', [])
  const [dialogBook, setDialogBook] = useState<Book | null>(null)

  const value: BookingContextValue = {
    bookings,
    // Новая бронь заменяет старую на ту же книгу
    reserve: (booking) =>
      setBookings((current) => [...current.filter((item) => item.bookId !== booking.bookId), booking]),
    cancel: (bookId) => setBookings((current) => current.filter((item) => item.bookId !== bookId)),
    dialogBook,
    openDialog: setDialogBook,
    closeDialog: () => setDialogBook(null),
  }

  return (
    <BookingContext value={value}>
      {children}
      <ReserveDialog />
    </BookingContext>
  )
}

import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { BookingContext } from './BookingContext'
import type { BookingContextValue } from './BookingContext'
import { ReserveDialog } from '../components/ReserveDialog'
import { Toast } from '../components/Toast'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { bookService } from '../services/BookService'
import { loadJSON, loadString, saveString } from '../services/storageService'
import type { Book } from '../models/Book'
import type { Booking, BookingType } from '../types/appTypes'
import { isActiveBooking } from '../utils/dateUtils'

// Ключи совпадают с новой версией сайта. Старый ключ читаем один раз,
// чтобы не потерять брони после обновления проекта.
const BOOKINGS_KEY = 'bookclub.reservations'
const LEGACY_BOOKINGS_KEY = 'bookclub:bookings'
const NAME_KEY = 'bookclub.name'

// Приводим данные из localStorage к актуальному виду:
// старые брони без type считаем бронями на дату, просроченные убираем.
function normalizeBookings(value: unknown): Booking[] {
  if (!Array.isArray(value)) return []

  return value.flatMap((raw) => {
    if (!raw || typeof raw !== 'object') return []
    const item = raw as Record<string, unknown>
    if (typeof item.bookId !== 'string' || typeof item.name !== 'string') return []

    const booking: Booking = {
      bookId: item.bookId,
      name: item.name,
      date: typeof item.date === 'string' ? item.date : '',
      type: item.type === 'queue' ? 'queue' : 'reserve',
      createdAt: typeof item.createdAt === 'number' ? item.createdAt : 0,
    }

    return isActiveBooking(booking) ? [booking] : []
  })
}

function readInitialBookings(): Booking[] {
  const current = loadJSON<unknown>(BOOKINGS_KEY, null)
  if (Array.isArray(current)) return normalizeBookings(current)
  return normalizeBookings(loadJSON<unknown>(LEGACY_BOOKINGS_KEY, []))
}

// Хранит брони (с сохранением в localStorage) и состояние окна бронирования.
// Само окно и уведомление рисуются здесь один раз и доступны на любой странице.
export function BookingProvider({ children }: { children: ReactNode }) {
  const [bookings, setBookings] = useLocalStorage<Booking[]>(BOOKINGS_KEY, readInitialBookings())
  const [dialogBook, setDialogBook] = useState<Book | null>(null)
  const [dialogMode, setDialogMode] = useState<BookingType>('reserve')
  const [visitorName, setVisitorName] = useState(() => loadString(NAME_KEY))
  const [toast, setToast] = useState<string | null>(null)
  const toastTimer = useRef<number | null>(null)

  // Убираем таймер уведомления при размонтировании приложения
  useEffect(
    () => () => {
      if (toastTimer.current !== null) window.clearTimeout(toastTimer.current)
    },
    [],
  )

  const showToast = (text: string) => {
    setToast(text)
    if (toastTimer.current !== null) window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(null), 4500)
  }

  const saveName = (name: string) => {
    const trimmed = name.trim()
    setVisitorName(trimmed)
    saveString(NAME_KEY, trimmed)
  }

  const cancel = (bookId: string, type: BookingType) => {
    setBookings((current) =>
      current.filter((booking) => !(booking.bookId === bookId && (booking.type ?? 'reserve') === type)),
    )

    const book = bookService.getById(bookId)
    if (book) {
      showToast(
        type === 'queue' ? `Вы вышли из очереди на «${book.title}».` : `Бронь на «${book.title}» отменена.`,
      )
    }
  }

  const value: BookingContextValue = {
    bookings,
    // Новая бронь заменяет старую запись того же типа на ту же книгу
    reserve: (booking) =>
      setBookings((current) => [
        ...current.filter(
          (item) => !(item.bookId === booking.bookId && (item.type ?? 'reserve') === booking.type),
        ),
        booking,
      ]),
    cancel,
    dialogBook,
    dialogMode,
    openDialog: (book, mode = 'reserve') => {
      setDialogBook(book)
      setDialogMode(mode)
    },
    closeDialog: () => setDialogBook(null),
    visitorName,
    saveName,
    toast,
    showToast,
  }

  return (
    <BookingContext value={value}>
      {children}
      <ReserveDialog />
      <Toast message={toast} />
    </BookingContext>
  )
}

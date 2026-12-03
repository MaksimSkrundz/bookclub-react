import { useContext } from 'react'
import { BookingContext } from '../context/BookingContext'

// Удобный доступ к броням из любого компонента
export function useBookings() {
  const value = useContext(BookingContext)
  if (!value) throw new Error('useBookings нужно использовать внутри BookingProvider')
  return value
}

import type { BookStatus } from '../types/bookTypes'
import { pluralize } from './helperFunctions'

// Record<BookStatus, string>: для каждого статуса обязательно есть подпись
const STATUS_LABELS: Record<BookStatus, string> = {
  available: 'Есть на полке',
  reserved: 'Забронирована',
  onhands: 'Сейчас на руках',
}

export function formatStatus(status: BookStatus): string {
  return STATUS_LABELS[status]
}

export function formatPages(pages: number): string {
  return `${pages} ${pluralize(pages, ['страница', 'страницы', 'страниц'])}`
}
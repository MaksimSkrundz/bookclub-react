import type { BookStatus } from '../types/bookTypes'
import type { DisplayStatus } from '../types/appTypes'
import { pluralize } from './helperFunctions'

// Record<BookStatus, string>: для каждого статуса обязательно есть подпись
const STATUS_LABELS: Record<BookStatus, string> = {
  available: 'Есть на полке',
  reserved: 'Забронирована',
  onhands: 'Сейчас на руках',
}

const DISPLAY_LABELS: Record<DisplayStatus, string> = {
  ...STATUS_LABELS,
  mine: 'Забронирована вами',
}

export function formatStatus(status: BookStatus): string {
  return STATUS_LABELS[status]
}

export function formatDisplayStatus(status: DisplayStatus): string {
  return DISPLAY_LABELS[status]
}

export function formatPages(pages: number): string {
  return `${pages} ${pluralize(pages, ['страница', 'страницы', 'страниц'])}`
}

// «2026-11-05» -> «четверг, 5 ноября»
export function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00`).toLocaleDateString('ru-RU', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })
}

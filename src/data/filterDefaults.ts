import type { BookFilter } from '../types/bookTypes'

// Значения фильтра по умолчанию (используются при открытии и сбросе)
export const DEFAULT_FILTER: BookFilter = {
  query: '',
  genre: 'all',
  author: 'all',
  country: 'all',
  yearFrom: '',
  yearTo: '',
  status: 'all',
  sort: 'title',
}

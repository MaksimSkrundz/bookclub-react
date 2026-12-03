import { Book } from '../models/Book'
import { booksData } from '../data/books'
import type { BookDto, BookFilter, SortKey } from '../types/bookTypes'
import type { Booking } from '../types/appTypes'
import { getStatusGroup } from '../utils/bookStatus'

// Правила сортировки: для каждого ключа своя функция сравнения
const SORTERS: Record<SortKey, (a: Book, b: Book) => number> = {
  title: (a, b) => a.title.localeCompare(b.title, 'ru'),
  'title-desc': (a, b) => b.title.localeCompare(a.title, 'ru'),
  author: (a, b) => a.author.localeCompare(b.author, 'ru') || a.title.localeCompare(b.title, 'ru'),
  'year-desc': (a, b) => b.year - a.year,
  'year-asc': (a, b) => a.year - b.year,
}

// Сервис каталога: хранит книги и умеет их искать, фильтровать и сортировать
export class BookService {
  private readonly books: Book[]

  constructor(dtos: BookDto[]) {
    this.books = dtos.map((dto) => Book.fromDto(dto))
  }

  getAll(): Book[] {
    return [...this.books]
  }

  getById(id: string): Book | undefined {
    return this.books.find((book) => book.id === id)
  }

  getNew(limit?: number): Book[] {
    const fresh = this.books.filter((book) => book.isNew)
    return limit === undefined ? fresh : fresh.slice(0, limit)
  }

  getBookOfMonth(): Book | undefined {
    return this.books.find((book) => book.isMonthBook)
  }

  // Списки для фильтров: без повторов, по алфавиту
  getGenres(): string[] {
    return this.uniqueSorted((book) => book.genre)
  }

  getAuthors(): string[] {
    return this.uniqueSorted((book) => book.author)
  }

  getCountries(): string[] {
    return this.uniqueSorted((book) => book.country)
  }

  // Самый ранний и самый поздний год в каталоге — для подсказок в полях
  getYearBounds(): { min: number; max: number } {
    const years = this.books.map((book) => book.year)
    return { min: Math.min(...years), max: Math.max(...years) }
  }

  // Похожие книги: тот же жанр или тот же автор
  getSimilar(book: Book, limit = 3): Book[] {
    return this.books
      .filter((item) => item.id !== book.id && (item.genre === book.genre || item.author === book.author))
      .slice(0, limit)
  }

  // Фильтрация каталога по запросу, жанру, автору, стране, годам и статусу
  filter(filter: BookFilter, bookings: Booking[] = []): Book[] {
    const query = filter.query.trim().toLowerCase()
    const yearFrom = filter.yearFrom === '' ? null : Number(filter.yearFrom)
    const yearTo = filter.yearTo === '' ? null : Number(filter.yearTo)

    return this.books
      .filter((book) => {
        const matchQuery =
          query === '' || book.title.toLowerCase().includes(query) || book.author.toLowerCase().includes(query)
        const matchGenre = filter.genre === 'all' || book.genre === filter.genre
        const matchAuthor = filter.author === 'all' || book.author === filter.author
        const matchCountry = filter.country === 'all' || book.country === filter.country
        const matchFrom = yearFrom === null || Number.isNaN(yearFrom) || book.year >= yearFrom
        const matchTo = yearTo === null || Number.isNaN(yearTo) || book.year <= yearTo
        const matchStatus = filter.status === 'all' || getStatusGroup(book, bookings) === filter.status
        return matchQuery && matchGenre && matchAuthor && matchCountry && matchFrom && matchTo && matchStatus
      })
      .sort(SORTERS[filter.sort])
  }

  private uniqueSorted(select: (book: Book) => string): string[] {
    return [...new Set(this.books.map(select))].sort((a, b) => a.localeCompare(b, 'ru'))
  }
}

// Один общий экземпляр на всё приложение
export const bookService = new BookService(booksData)

import { Book } from '../models/Book'
import { booksData } from '../data/books'
import type { BookDto, BookFilter, SortKey } from '../types/bookTypes'

// Правила сортировки: для каждого ключа своя функция сравнения
const SORTERS: Record<SortKey, (a: Book, b: Book) => number> = {
  title: (a, b) => a.title.localeCompare(b.title, 'ru'),
  author: (a, b) => a.author.localeCompare(b.author, 'ru'),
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

  // Список жанров без повторов, по алфавиту
  getGenres(): string[] {
    return [...new Set(this.books.map((book) => book.genre))].sort((a, b) => a.localeCompare(b, 'ru'))
  }

  // Похожие книги: тот же жанр или тот же автор
  getSimilar(book: Book, limit = 3): Book[] {
    return this.books
      .filter((item) => item.id !== book.id && (item.genre === book.genre || item.author === book.author))
      .slice(0, limit)
  }

  // Фильтрация каталога по запросу, жанру и статусу с последующей сортировкой
  filter(filter: BookFilter): Book[] {
    const query = filter.query.trim().toLowerCase()
    return this.books
      .filter((book) => {
        const matchQuery =
          query === '' || book.title.toLowerCase().includes(query) || book.author.toLowerCase().includes(query)
        const matchGenre = filter.genre === 'all' || book.genre === filter.genre
        const matchStatus = filter.status === 'all' || book.status === filter.status
        return matchQuery && matchGenre && matchStatus
      })
      .sort(SORTERS[filter.sort])
  }
}

// Один общий экземпляр на всё приложение
export const bookService = new BookService(booksData)

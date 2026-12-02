import { Book } from '../models/Book'
import { booksData } from '../data/books'
import type { BookDto } from '../types/bookTypes'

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
}

// Один общий экземпляр на всё приложение
export const bookService = new BookService(booksData)
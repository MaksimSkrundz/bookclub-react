import { LibraryItem } from './LibraryItem'
import type { BookDto, BookStatus } from '../types/bookTypes'

export class Book extends LibraryItem {
  readonly author: string
  readonly genre: string
  readonly country: string
  readonly pages: number
  readonly cover: string
  readonly coverColors?: [string, string]
  readonly summary: string
  readonly history: string[]
  readonly authorBio: string
  readonly facts: string[]
  readonly isNew: boolean
  readonly isMonthBook: boolean
  private _status: BookStatus

  // Конструктор закрыт: книгу создают только через Book.fromDto()
  private constructor(dto: BookDto) {
    super(dto.id, dto.title, dto.year)
    this.author = dto.author
    this.genre = dto.genre
    this.country = dto.country
    this.pages = dto.pages
    this.cover = dto.cover
    this.coverColors = dto.coverColors
    this.summary = dto.summary
    this.history = [...dto.history]
    this.authorBio = dto.authorBio
    this.facts = [...dto.facts]
    this.isNew = dto.isNew
    this.isMonthBook = dto.isMonthBook ?? false
    this._status = dto.status
  }

  // Статический метод: вызывается у класса, а не у объекта (Book.fromDto(...))
  static fromDto(dto: BookDto): Book {
    return new Book(dto)
  }

  get status(): BookStatus {
    return this._status
  }

  get isAvailable(): boolean {
    return this._status === 'available'
  }

  // Изменение состояния только через метод с проверкой
  reserve(): void {
    if (this._status !== 'available') {
      throw new Error(`Книгу «${this._title}» нельзя забронировать: она уже занята`)
    }
    this._status = 'reserved'
  }

  // Полиморфизм: своя реализация абстрактного метода
  describe(): string {
    return `«${this._title}» — ${this.author}, ${this._year}`
  }
}
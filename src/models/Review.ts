import type { ReviewDto } from '../types/bookTypes'

export class Review {
  readonly author: string
  readonly text: string
  private _rating: number

  constructor(author: string, text: string, rating: number) {
    this.author = author
    this.text = text
    this._rating = Review.checkRating(rating)
  }

  static fromDto(dto: ReviewDto): Review {
    return new Review(dto.author, dto.text, dto.rating)
  }

  get rating(): number {
    return this._rating
  }

  // Сеттер с проверкой: оценку вне диапазона 1–5 не принимаем
  set rating(value: number) {
    this._rating = Review.checkRating(value)
  }

  // Строка из звёзд для вывода: «★★★★☆»
  get stars(): string {
    return '★'.repeat(this._rating) + '☆'.repeat(5 - this._rating)
  }

  private static checkRating(value: number): number {
    if (!Number.isInteger(value) || value < 1 || value > 5) {
      throw new RangeError('Оценка должна быть целым числом от 1 до 5')
    }
    return value
  }
}
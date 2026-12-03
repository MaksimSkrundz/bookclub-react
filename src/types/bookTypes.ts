// Допустимые статусы книги: union-тип вместо enum
// (шаблон Vite запрещает enum из-за настройки erasableSyntaxOnly)
export type BookStatus = 'available' | 'reserved' | 'onhands'

// DTO (Data Transfer Object): форма «сырых» данных, как они лежат в data/books.ts
export interface BookDto {
  id: string
  title: string
  author: string
  year: number
  genre: string
  country: string
  pages: number
  status: BookStatus
  isNew: boolean
  isMonthBook?: boolean
  cover: string
  coverColors?: [string, string]
  summary: string
  history: string[]
  authorBio: string
  facts: string[]
}

export interface ReviewDto {
  author: string
  text: string
  rating: number
}

// Варианты сортировки каталога
export type SortKey = 'title' | 'title-desc' | 'author' | 'year-desc' | 'year-asc'

// Параметры фильтра каталога. 'all' означает «без ограничения».
// Годы храним строками: так их удобно держать в <input type="number">.
export interface BookFilter {
  query: string
  genre: string
  author: string
  country: string
  yearFrom: string
  yearTo: string
  status: BookStatus | 'all'
  sort: SortKey
}

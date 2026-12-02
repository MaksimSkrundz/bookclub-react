// Абстрактный класс: общий предок для всего, что лежит в библиотеке клуба.
// Создать new LibraryItem() нельзя, можно только наследоваться.
export abstract class LibraryItem {
  protected readonly _id: string
  protected _title: string
  protected _year: number

  constructor(id: string, title: string, year: number) {
    this._id = id
    this._title = title
    this._year = year
  }

  get id(): string {
    return this._id
  }

  get title(): string {
    return this._title
  }

  get year(): number {
    return this._year
  }

  // Абстрактный метод: тела нет, каждый наследник обязан написать свой
  abstract describe(): string
}
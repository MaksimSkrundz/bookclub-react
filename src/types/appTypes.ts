import type { BookStatus } from './bookTypes'

// Тема оформления приложения
export type Theme = 'light' | 'dark'

// Имена страниц приложения (используются в маршрутизации)
export type RouteName = 'home' | 'catalog' | 'about' | 'join' | 'book'

// Текущий маршрут: имя страницы и необязательный параметр (id книги для страницы книги)
export interface Route {
  name: RouteName
  param?: string
}

// Данные одного пункта меню (используются в Menu и MenuItem)
export interface MenuItemData {
  label: string
  href: string
  route: RouteName
}

// Статус для показа пользователю: к трём статусам книги добавляется «забронирована вами»
export type DisplayStatus = BookStatus | 'mine'

// Бронь книги, которую сделал посетитель
export interface Booking {
  bookId: string
  name: string
  date: string // дата в формате ГГГГ-ММ-ДД
}

// Заявка на вступление в клуб
export interface Application {
  name: string
  email: string
  createdAt: string
}

// Вопрос и ответ для блока «Частые вопросы»
export interface FaqItem {
  question: string
  answer: string
}

// Цитата из книги
export interface Quote {
  text: string
  from: string
}

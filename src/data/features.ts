import type { IconName } from '../components/Icon'

// Карточки блока «Чем живёт клуб» на главной странице
export interface Feature {
  icon: IconName
  title: string
  text: string
}

export const FEATURES: Feature[] = [
  { icon: 'user', title: 'Встречи раз в две недели', text: 'Каждый второй четверг в 19:00 обсуждаем одну книгу. Чай за наш счёт, спорить можно сколько угодно.' },
  { icon: 'book', title: 'День обмена', text: 'По субботам приносите прочитанное и забирайте то, что приглянулось. Лишние книги находят новый дом.' },
  { icon: 'check', title: 'Бронь через сайт', text: 'Нашли книгу в каталоге — забронируйте на удобный день и заберите без очереди.' },
]

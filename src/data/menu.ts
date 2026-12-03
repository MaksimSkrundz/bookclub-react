import type { MenuItemData } from '../types/appTypes'

// Пункты главного меню. «Регистрация» и «Авторизация» живут отдельно в шапке.
export const MENU_ITEMS: MenuItemData[] = [
  { label: 'Главная', href: '#/', route: 'home' },
  { label: 'Каталог', href: '#/catalog', route: 'catalog' },
  { label: 'О клубе', href: '#/about', route: 'about' },
  { label: 'Расписание', href: '#/schedule', route: 'schedule' },
]

import type { MenuItemData } from '../types/appTypes'

// Пункты главного меню
export const MENU_ITEMS: MenuItemData[] = [
  { label: 'Главная', href: '#/', route: 'home' },
  { label: 'Каталог', href: '#/catalog', route: 'catalog' },
  { label: 'О клубе', href: '#/about', route: 'about' },
  { label: 'Вступить', href: '#/join', route: 'join' },
]

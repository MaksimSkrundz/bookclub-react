// Тема оформления приложения
export type Theme = 'light' | 'dark'

// Данные одного пункта меню (используются в Menu и MenuItem)
export interface MenuItemData {
  label: string
  href: string
}
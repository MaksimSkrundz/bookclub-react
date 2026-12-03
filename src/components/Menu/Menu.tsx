import { MenuItem } from '../MenuItem'
import type { MenuItemData, RouteName } from '../../types/appTypes'

interface MenuProps {
  items: MenuItemData[]
  current: RouteName // имя текущей страницы
}

// Главное меню сайта (тег <nav>)
export function Menu({ items, current }: MenuProps) {
  return (
    <nav aria-label="Основное меню">
      <ul className="flex flex-wrap gap-1">
        {items.map((item) => (
          <MenuItem key={item.route} item={item} active={item.route === current} />
        ))}
      </ul>
    </nav>
  )
}

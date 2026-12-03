import { MenuItem } from '../MenuItem'
import type { MenuItemData, RouteName } from '../../types/appTypes'
import { cx } from '../../utils/helperFunctions'

interface MenuProps {
  items: MenuItemData[]
  current: RouteName // имя текущей страницы
  className?: string
}

// Главное меню сайта (тег <nav>)
export function Menu({ items, current, className }: MenuProps) {
  return (
    <nav aria-label="Основное меню">
      <ul className={cx('flex flex-col gap-1 py-3 lg:flex-row lg:flex-wrap lg:py-0', className)}>
        {items.map((item) => (
          <MenuItem key={item.route} item={item} active={item.route === current} />
        ))}
      </ul>
    </nav>
  )
}

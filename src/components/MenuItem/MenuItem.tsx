import { Link } from '../Link'
import type { MenuItemData } from '../../types/appTypes'

interface MenuItemProps {
  item: MenuItemData
  active: boolean // true, если это текущая страница
}

// Один пункт меню
export function MenuItem({ item, active }: MenuItemProps) {
  return (
    <li>
      <Link
        href={item.href}
        variant="nav"
        aria-current={active ? 'page' : undefined}
        className={active ? 'bg-teal-50 font-bold text-brand dark:bg-night-soft dark:text-teal-300' : undefined}
      >
        {item.label}
      </Link>
    </li>
  )
}

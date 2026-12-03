import { Button } from '../Button'
import { Logo } from '../Logo'
import { Menu } from '../Menu'
import { Tooltip } from '../Tooltip'
import { MENU_ITEMS } from '../../data/menu'
import { useTheme } from '../../hooks/useTheme'
import type { RouteName } from '../../types/appTypes'
import { CONTAINER } from '../../utils/classNames'
import { cx } from '../../utils/helperFunctions'

// Шапка сайта: логотип, меню и переключатель темы
export function Header({ current }: { current: RouteName }) {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <header className="sticky top-0 z-40 border-b border-slate-900/10 bg-white/85 backdrop-blur dark:border-white/10 dark:bg-night/85">
      <div className={cx(CONTAINER, 'flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-3')}>
        <Logo />
        {/* На узких экранах меню уходит на отдельную строку (order-3 w-full) */}
        <div className="order-3 w-full md:order-none md:w-auto">
          <Menu items={MENU_ITEMS} current={current} />
        </div>
        <Tooltip text={isDark ? 'Включить светлую тему' : 'Включить тёмную тему'} position="bottom">
          <Button
            variant="outline"
            size="sm"
            icon={isDark ? 'sun' : 'moon'}
            onClick={toggleTheme}
            aria-label="Переключить тему"
            aria-pressed={isDark}
          />
        </Tooltip>
      </div>
    </header>
  )
}

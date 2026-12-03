import { useEffect, useState } from 'react'
import { Button } from '../Button'
import { Icon } from '../Icon'
import { Link } from '../Link'
import { Logo } from '../Logo'
import { Menu } from '../Menu'
import { Tooltip } from '../Tooltip'
import { MENU_ITEMS } from '../../data/menu'
import { useTheme } from '../../hooks/useTheme'
import type { RouteName } from '../../types/appTypes'
import { CONTAINER } from '../../utils/classNames'
import { cx } from '../../utils/helperFunctions'

// Шапка сайта: логотип, меню, регистрация/авторизация и переключатель темы
export function Header({ current }: { current: RouteName }) {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'
  const [menuOpen, setMenuOpen] = useState(false)

  // Esc закрывает мобильное меню
  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)
  const themeLabel = isDark ? 'Включить светлую тему' : 'Включить тёмную тему'
  const activeLink = 'bg-teal-50 font-bold text-brand dark:bg-night-soft dark:text-teal-300'

  return (
    <header className="sticky top-0 z-40 border-b border-slate-900/10 bg-white/85 backdrop-blur dark:border-white/10 dark:bg-night/85">
      <div className={cx(CONTAINER, 'flex flex-wrap items-center gap-x-4 gap-y-2 py-3 lg:flex-nowrap')}>
        <Logo className="mr-auto lg:mr-0 lg:flex-1" />

        {/* На мобильных тема и кнопка меню остаются в верхней строке */}
        <div className="flex items-center gap-2 lg:hidden">
          <Tooltip text={themeLabel} position="bottom">
            <Button
              variant="outline"
              size="icon"
              icon={isDark ? 'sun' : 'moon'}
              onClick={toggleTheme}
              aria-label="Переключить тему"
              aria-pressed={isDark}
            />
          </Tooltip>
          <Button
            variant="outline"
            size="icon"
            icon={menuOpen ? 'close' : 'menu'}
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
          />
        </div>

        <div
          id="site-menu"
          className={cx('w-full lg:contents', menuOpen ? 'block' : 'hidden')}
          onClick={closeMenu}
        >
          <Menu items={MENU_ITEMS} current={current} />

          <div className="flex flex-col gap-2 border-t border-slate-900/10 pb-3 pt-3 dark:border-white/10 lg:flex-1 lg:flex-row lg:items-center lg:justify-end lg:border-0 lg:p-0">
            <Link
              href="#/join"
              variant="nav"
              aria-current={current === 'join' ? 'page' : undefined}
              className={current === 'join' ? activeLink : undefined}
            >
              <Icon name="user" size={20} />
              <span>Регистрация</span>
            </Link>
            <Link
              href="#/login"
              variant="button-outline"
              aria-current={current === 'login' ? 'page' : undefined}
              className={current === 'login' ? 'bg-brand text-white hover:bg-brand-dark dark:bg-brand dark:text-white' : undefined}
            >
              <Icon name="login" size={20} />
              <span>Авторизация</span>
            </Link>
            <Tooltip text={themeLabel} position="bottom">
              <Button
                variant="outline"
                size="icon"
                icon={isDark ? 'sun' : 'moon'}
                onClick={toggleTheme}
                aria-label="Переключить тему"
                aria-pressed={isDark}
                className="hidden cursor-pointer self-center lg:inline-flex"
              />
            </Tooltip>
          </div>
        </div>
      </div>
    </header>
  )
}

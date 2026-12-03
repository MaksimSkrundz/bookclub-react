import { useEffect } from 'react'
import type { ReactNode } from 'react'
import { ThemeContext } from './ThemeContext'
import { useLocalStorage } from '../hooks/useLocalStorage'
import type { Theme } from '../types/appTypes'

// Если выбор не сохранён, берём тему операционной системы
function getSystemTheme(): Theme {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useLocalStorage<Theme>('bookclub:theme', getSystemTheme())

  // Класс dark на <html> включает тёмные стили Tailwind (dark:...)
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  const toggleTheme = () => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))

  return <ThemeContext value={{ theme, toggleTheme }}>{children}</ThemeContext>
}

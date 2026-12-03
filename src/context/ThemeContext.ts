import { createContext } from 'react'
import type { Theme } from '../types/appTypes'

export interface ThemeContextValue {
  theme: Theme
  toggleTheme: () => void
}

// Контекст темы. null означает, что провайдер не подключён
export const ThemeContext = createContext<ThemeContextValue | null>(null)

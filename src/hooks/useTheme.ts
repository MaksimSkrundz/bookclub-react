import { useContext } from 'react'
import { ThemeContext } from '../context/ThemeContext'

// Удобный доступ к теме из любого компонента
export function useTheme() {
  const value = useContext(ThemeContext)
  if (!value) throw new Error('useTheme нужно использовать внутри ThemeProvider')
  return value
}

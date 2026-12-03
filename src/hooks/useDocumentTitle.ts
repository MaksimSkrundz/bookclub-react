import { useEffect } from 'react'

// Устанавливает заголовок вкладки браузера для текущей страницы
export function useDocumentTitle(title: string): void {
  useEffect(() => {
    document.title = `${title} — Закладка`
  }, [title])
}

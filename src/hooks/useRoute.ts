import { useEffect, useState } from 'react'
import type { Route } from '../types/appTypes'

// Превращает hash адреса в маршрут: '#/book/master' -> { name: 'book', param: 'master' }
function parseHash(hash: string): Route {
  const [first, second] = hash.replace(/^#\/?/, '').split('/')
  switch (first) {
    case 'catalog':
      return { name: 'catalog' }
    case 'about':
      return { name: 'about' }
    case 'join':
      return { name: 'join' }
    case 'schedule':
      return { name: 'schedule' }
    case 'login':
      return { name: 'login' }
    case 'book':
      return { name: 'book', param: second ? decodeURIComponent(second) : undefined }
    default:
      return { name: 'home' }
  }
}

// Маршрутизация без сторонних библиотек: страница выбирается по части адреса после «#»
export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash))

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHash(window.location.hash))
      window.scrollTo(0, 0) // при переходе возвращаемся к началу страницы
    }
    window.addEventListener('hashchange', onHashChange)
    // Функция очистки: убираем обработчик, когда компонент удаляется
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  return route
}

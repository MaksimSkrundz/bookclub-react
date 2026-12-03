import { BookingProvider } from './context/BookingProvider'
import { ThemeProvider } from './context/ThemeProvider'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { useRoute } from './hooks/useRoute'
import { AboutPage } from './pages/AboutPage'
import { BookPage } from './pages/BookPage'
import { CatalogPage } from './pages/CatalogPage'
import { HomePage } from './pages/HomePage'
import { JoinPage } from './pages/JoinPage'
import { LoginPage } from './pages/LoginPage'
import { SchedulePage } from './pages/SchedulePage'
import type { Route } from './types/appTypes'
import './App.scss'

// Выбирает страницу по текущему маршруту
function renderPage(route: Route) {
  switch (route.name) {
    case 'catalog':
      return <CatalogPage />
    case 'about':
      return <AboutPage />
    case 'join':
      return <JoinPage />
    case 'schedule':
      return <SchedulePage />
    case 'login':
      return <LoginPage />
    case 'book':
      return <BookPage bookId={route.param} />
    default:
      return <HomePage />
  }
}

// Корневой компонент: провайдеры (тема, брони), шапка, страница, подвал
export default function App() {
  const route = useRoute()

  return (
    <ThemeProvider>
      <BookingProvider>
        <div className="app flex flex-col bg-paper text-slate-800 transition-colors dark:bg-night dark:text-slate-100">
          <a
            href="#content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-white"
          >
            К содержимому
          </a>
          {/* Страница книги подсвечивает в меню «Каталог» */}
          <Header current={route.name === 'book' ? 'catalog' : route.name} />
          <div className="flex-1">{renderPage(route)}</div>
          <Footer />
        </div>
      </BookingProvider>
    </ThemeProvider>
  )
}

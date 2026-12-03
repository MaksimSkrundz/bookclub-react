# Закладка — книжный клуб (React + TypeScript + Tailwind + SASS)

Лабораторная работа: React-компоненты. Сайт книжного клуба и мини-библиотеки.

## Запуск

    npm install
    npm run dev      # режим разработки: http://localhost:5173
    npm run build    # проверка типов и сборка
    npm run lint     # линтер

## Страницы (маршрутизация по hash, без сторонних библиотек)

| Адрес            | Страница                          |
|------------------|-----------------------------------|
| `#/`             | Главная (HomePage)                |
| `#/catalog`      | Каталог с фильтрами (CatalogPage) |
| `#/book/<id>`    | Страница книги (BookPage)         |
| `#/about`        | О клубе (AboutPage)               |
| `#/schedule`     | Расписание (SchedulePage)         |
| `#/join`         | Регистрация (JoinPage)            |
| `#/login`        | Авторизация (LoginPage)           |

Каталог поддерживает поиск по названию и автору, фильтры по жанру, автору, стране,
годам и наличию, сортировку и счётчики статусов. Книгу можно забронировать на дату
(бронь держится три дня) или встать в очередь, если она на руках. Брони и имя
посетителя сохраняются в `localStorage`.

## Структура src/

    components/  компоненты, каждый в своей папке (Header, Footer, Menu, Card, Button ...)
    pages/       страницы, собранные из компонентов
    context/     контексты: тема (ThemeProvider) и брони (BookingProvider)
    hooks/       свои хуки: useRoute, useTheme, useBookings, useLocalStorage, useDocumentTitle
    services/    BookService (каталог) и storageService (localStorage)
    models/      классы ООП: LibraryItem, Book, Review
    data/        данные: книги, меню, цитаты, тексты страниц
    types/       типы и интерфейсы TypeScript
    utils/       вспомогательные функции и общие классы Tailwind
    styles/      tailwind.css (подключение Tailwind и тема)

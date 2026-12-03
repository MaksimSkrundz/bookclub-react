// Общие наборы классов Tailwind, чтобы не повторять длинные строки в компонентах

// Центрирование содержимого с ограничением ширины
export const CONTAINER = 'mx-auto w-full max-w-6xl px-4'

// Карточка (светлая и тёмная тема)
export const CARD_BOX =
  'rounded-2xl border border-slate-900/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-night-card'

// Поле ввода
export const INPUT =
  'w-full rounded-xl border border-slate-900/20 bg-white px-4 py-2.5 placeholder:text-slate-400 ' +
  'focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/40 ' +
  'dark:border-white/20 dark:bg-night dark:placeholder:text-slate-500'

// Градиентный фон для крупных блоков
export const GRADIENT = 'bg-gradient-to-br from-teal-700 to-teal-950 text-white dark:from-teal-800 dark:to-[#0a1f1d]'

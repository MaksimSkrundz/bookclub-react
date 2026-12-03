import { cx } from '../../utils/helperFunctions'

// Всплывающее уведомление внизу экрана. Всегда остаётся в DOM,
// поэтому переход прозрачности анимируется.
export function Toast({ message }: { message: string | null }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cx(
        'fixed bottom-6 left-1/2 z-50 max-w-[90vw] -translate-x-1/2 rounded-2xl bg-slate-900 px-5 py-3 text-white shadow-2xl transition duration-300 dark:bg-teal-100 dark:text-slate-900',
        message ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-5 opacity-0',
      )}
    >
      {message}
    </div>
  )
}

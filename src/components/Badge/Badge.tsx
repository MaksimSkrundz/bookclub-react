import type { DisplayStatus } from '../../types/appTypes'
import { formatDisplayStatus } from '../../utils/formatters'

// Цвета бейджа и точки для каждого статуса
const STYLES: Record<DisplayStatus, { badge: string; dot: string }> = {
  available: { badge: 'bg-green-100 text-green-800 dark:bg-green-400/15 dark:text-green-400', dot: 'bg-green-500' },
  reserved: { badge: 'bg-amber-100 text-amber-800 dark:bg-amber-400/15 dark:text-amber-400', dot: 'bg-amber-500' },
  onhands: { badge: 'bg-red-100 text-red-800 dark:bg-red-400/15 dark:text-red-400', dot: 'bg-red-500' },
  mine: { badge: 'bg-blue-100 text-blue-800 dark:bg-blue-300/15 dark:text-blue-300', dot: 'bg-blue-500' },
}

interface BadgeProps {
  status: DisplayStatus
  note?: string // дополнительная пометка, например «вы в очереди»
}

// Бейдж со статусом книги
export function Badge({ status, note }: BadgeProps) {
  const style = STYLES[status]
  return (
    <span className={`inline-flex w-fit items-center gap-2 rounded-full px-3 py-1 text-xs font-bold ${style.badge}`}>
      <span className={`size-2 rounded-full ${style.dot}`} aria-hidden="true" />
      {formatDisplayStatus(status)}
      {note && ` · ${note}`}
    </span>
  )
}

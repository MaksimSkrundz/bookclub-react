import { Image } from '../Image'
import { cx, getInitials } from '../../utils/helperFunctions'

export type AvatarSize = 'sm' | 'md' | 'lg'

interface AvatarProps {
  name: string
  src?: string
  size?: AvatarSize
  className?: string
}

const SIZES: Record<AvatarSize, string> = {
  sm: 'size-8 text-xs',
  md: 'size-10 text-sm',
  lg: 'size-14 text-lg',
}

export function Avatar({ name, src, size = 'md', className }: AvatarProps) {
  const base = cx(
    'inline-grid shrink-0 place-items-center overflow-hidden rounded-full bg-brand font-semibold text-white',
    SIZES[size],
    className,
  )

  // Есть фото: показываем его. Нет фото: показываем инициалы
  if (src) {
    return (
      <span className={base}>
        <Image src={src} alt={name} className="size-full object-cover" />
      </span>
    )
  }
  return (
    <span className={base} role="img" aria-label={name}>
      {getInitials(name)}
    </span>
  )
}

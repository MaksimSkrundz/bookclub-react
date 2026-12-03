import { Link } from '../Link'
import { Image } from '../Image'
import { cx } from '../../utils/helperFunctions'

interface LogoProps {
  className?: string
}

// Составной компонент: собран из Link и Image
export function Logo({ className }: LogoProps) {
  return (
    <Link href="#/" variant="plain" className={cx('gap-3 font-serif text-xl font-bold', className)}>
      <Image src="/images/logo.svg" alt="" width={40} height={40} className="size-10" />
      <span>Закладка</span>
    </Link>
  )
}

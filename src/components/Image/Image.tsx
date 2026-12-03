import type { ComponentPropsWithoutRef } from 'react'
import { cx } from '../../utils/helperFunctions'

export type ImageRatio = 'auto' | 'cover' | 'square'

// Omit убирает необязательный alt из <img>, а мы объявляем его обязательным
interface ImageProps extends Omit<ComponentPropsWithoutRef<'img'>, 'alt'> {
  alt: string
  ratio?: ImageRatio
}

const RATIOS: Record<ImageRatio, string> = {
  auto: '',
  cover: 'aspect-[2/3] w-full object-cover',
  square: 'aspect-square object-cover',
}

export function Image({ alt, ratio = 'auto', loading = 'lazy', className, ...rest }: ImageProps) {
  return <img alt={alt} loading={loading} className={cx(RATIOS[ratio], className)} {...rest} />
}

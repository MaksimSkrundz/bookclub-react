import { useEffect, useRef, useState } from 'react'
import { Button } from '../Button'
import { Image } from '../Image'
import { Link } from '../Link'
import { Text } from '../Text'
import { Title } from '../Title'
import { CAROUSEL_SLIDES } from '../../data/carousel'
import { bookService } from '../../services/BookService'
import { cx } from '../../utils/helperFunctions'

// Собираем слайды один раз: данные книги берём из общего сервиса
const SLIDES = CAROUSEL_SLIDES.flatMap((slide) => {
  const book = bookService.getById(slide.bookId)
  return book ? [{ ...slide, book }] : []
})

const DELAY = 5000

// Карусель книг: автопрокрутка, пауза при наведении и фокусе, стрелки, точки и свайп
export function Carousel() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [hovered, setHovered] = useState(false)
  const startX = useRef<number | null>(null)

  useEffect(() => {
    if (paused || hovered) return
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % SLIDES.length)
    }, DELAY)
    return () => window.clearInterval(timer)
  }, [paused, hovered, index])

  const go = (delta: number) => {
    setIndex((current) => (current + delta + SLIDES.length) % SLIDES.length)
  }

  const toggleLabel = paused ? 'Запустить автопрокрутку' : 'Остановить автопрокрутку'

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Подборка книг клуба"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setHovered(false)
      }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') {
          event.preventDefault()
          go(-1)
        }
        if (event.key === 'ArrowRight') {
          event.preventDefault()
          go(1)
        }
      }}
    >
      <div className="overflow-hidden rounded-3xl border border-slate-900/10 shadow-sm dark:border-white/10">
        <div
          className="flex touch-pan-y transition-transform duration-500 ease-out motion-reduce:transition-none"
          style={{ transform: `translateX(-${index * 100}%)` }}
          aria-live={paused || hovered ? 'polite' : 'off'}
          onPointerDown={(event) => {
            startX.current = event.clientX
          }}
          onPointerUp={(event) => {
            if (startX.current === null) return
            const dx = event.clientX - startX.current
            startX.current = null
            if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
          }}
          onPointerCancel={() => {
            startX.current = null
          }}
        >
          {SLIDES.map((slide, slideIndex) => {
            const active = slideIndex === index
            return (
              <article
                key={slide.bookId}
                aria-roledescription="slide"
                aria-label={`${slideIndex + 1} из ${SLIDES.length}`}
                aria-hidden={!active}
                className="grid w-full shrink-0 items-center gap-6 bg-gradient-to-br from-teal-50 to-white p-6 dark:from-night-soft dark:to-night-card sm:grid-cols-[180px_1fr] sm:gap-10 sm:p-10 lg:grid-cols-[220px_1fr] lg:p-12"
              >
                <Image
                  src={slide.book.cover}
                  alt={`Обложка книги «${slide.book.title}»`}
                  loading={slideIndex === 0 ? 'eager' : 'lazy'}
                  className="mx-auto aspect-[2/3] w-36 rounded-xl object-cover shadow-xl sm:w-full"
                />
                <div>
                  <p className="mb-1 text-sm font-semibold uppercase tracking-widest text-brand dark:text-teal-300">
                    {slide.label}
                  </p>
                  <Title level={3} className="text-2xl leading-tight sm:text-3xl lg:text-4xl">
                    {slide.book.title}
                  </Title>
                  <Text variant="muted" className="mb-3">
                    {slide.book.author}
                  </Text>
                  <Text className="max-w-xl">{slide.summary}</Text>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <Link
                      href={`#/book/${encodeURIComponent(slide.book.id)}`}
                      variant="button"
                      tabIndex={active ? undefined : -1}
                    >
                      Подробнее
                    </Link>
                    <Link
                      href="#/catalog"
                      variant="button-outline"
                      tabIndex={active ? undefined : -1}
                      className="px-6 py-3"
                    >
                      В каталог
                    </Link>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
        <Button variant="outline" size="icon" icon="chevron-left" onClick={() => go(-1)} aria-label="Предыдущий слайд" />
        <div className="flex items-center gap-2">
          {SLIDES.map((slide, dotIndex) => (
            <button
              key={slide.bookId}
              type="button"
              onClick={() => setIndex(dotIndex)}
              aria-label={`Слайд ${dotIndex + 1} из ${SLIDES.length}`}
              aria-current={dotIndex === index ? 'true' : undefined}
              className={cx(
                'h-3 rounded-full transition-all duration-300',
                dotIndex === index
                  ? 'w-8 bg-brand dark:bg-teal-300'
                  : 'w-3 bg-slate-400/60 hover:bg-slate-500 dark:bg-white/30 dark:hover:bg-white/50',
              )}
            />
          ))}
        </div>
        <Button variant="outline" size="icon" icon="chevron-right" onClick={() => go(1)} aria-label="Следующий слайд" />
        <Button
          variant="outline"
          size="icon"
          icon={paused ? 'play' : 'pause'}
          onClick={() => setPaused((value) => !value)}
          aria-pressed={paused}
          aria-label={toggleLabel}
          title={toggleLabel}
          className="ml-2"
        />
      </div>
    </section>
  )
}

import { Button } from '../Button'
import { Card } from '../Card'
import { Field } from '../Field'
import type { BookFilter, BookStatus, SortKey } from '../../types/bookTypes'
import { INPUT } from '../../utils/classNames'

interface FilterFormProps {
  filter: BookFilter
  genres: string[]
  authors: string[]
  countries: string[]
  yearBounds: { min: number; max: number }
  counts: Record<BookStatus | 'all', number>
  resultCount: number
  totalCount: number
  onChange: (filter: BookFilter) => void
  onReset: () => void
}

const STATUS_OPTIONS: { value: BookStatus | 'all'; label: string; dot: string }[] = [
  { value: 'all', label: 'Все', dot: 'bg-slate-400' },
  { value: 'available', label: 'Есть на полке', dot: 'bg-green-500' },
  { value: 'reserved', label: 'Забронированы', dot: 'bg-amber-500' },
  { value: 'onhands', label: 'На руках', dot: 'bg-red-500' },
]

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: 'title', label: 'По названию А → Я' },
  { value: 'title-desc', label: 'По названию Я → А' },
  { value: 'author', label: 'По автору' },
  { value: 'year-desc', label: 'Сначала новые' },
  { value: 'year-asc', label: 'Сначала старые' },
]

// Форма фильтров каталога. «Управляемая»: значения хранит родитель, форма только показывает их
export function FilterForm({
  filter,
  genres,
  authors,
  countries,
  yearBounds,
  counts,
  resultCount,
  totalCount,
  onChange,
  onReset,
}: FilterFormProps) {
  // Меняем одно поле, остальные оставляем как были
  const update = (patch: Partial<BookFilter>) => onChange({ ...filter, ...patch })

  return (
    <Card as="section" className="mb-8 space-y-5">
      <form role="search" aria-label="Фильтры каталога" className="space-y-5" onSubmit={(event) => event.preventDefault()}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="sm:col-span-2">
            <Field
              label="Название или автор"
              type="search"
              value={filter.query}
              onChange={(event) => update({ query: event.target.value })}
              placeholder="Например, Булгаков"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="filter-genre" className="font-semibold">Жанр</label>
            <select
              id="filter-genre"
              className={INPUT}
              value={filter.genre}
              onChange={(event) => update({ genre: event.target.value })}
            >
              <option value="all">Все жанры</option>
              {genres.map((genre) => (
                <option key={genre} value={genre}>{genre}</option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="filter-author" className="font-semibold">Автор</label>
            <select
              id="filter-author"
              className={INPUT}
              value={filter.author}
              onChange={(event) => update({ author: event.target.value })}
            >
              <option value="all">Все авторы</option>
              {authors.map((author) => (
                <option key={author} value={author}>{author}</option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="filter-country" className="font-semibold">Страна</label>
            <select
              id="filter-country"
              className={INPUT}
              value={filter.country}
              onChange={(event) => update({ country: event.target.value })}
            >
              <option value="all">Все страны</option>
              {countries.map((country) => (
                <option key={country} value={country}>{country}</option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="filter-year-from" className="font-semibold">Год выхода</label>
            <div className="flex items-center gap-2">
              <input
                id="filter-year-from"
                className={INPUT}
                type="number"
                min="1000"
                max="2100"
                aria-label="Год выхода: от"
                placeholder={String(yearBounds.min)}
                value={filter.yearFrom}
                onChange={(event) => update({ yearFrom: event.target.value })}
              />
              <span aria-hidden="true">—</span>
              <input
                className={INPUT}
                type="number"
                min="1000"
                max="2100"
                aria-label="Год выхода: до"
                placeholder={String(yearBounds.max)}
                value={filter.yearTo}
                onChange={(event) => update({ yearTo: event.target.value })}
              />
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="filter-sort" className="font-semibold">Сортировка</label>
            <select
              id="filter-sort"
              className={INPUT}
              value={filter.sort}
              onChange={(event) => update({ sort: event.target.value as SortKey })}
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>{option.label}</option>
              ))}
            </select>
          </div>
        </div>

        <fieldset className="flex flex-wrap items-center gap-3">
          <legend className="mb-2 font-semibold">Наличие на полке</legend>
          {STATUS_OPTIONS.map((option) => (
            <label key={option.value} className="relative">
              {/* Радиокнопка скрыта, а её состояние рисует соседний span (peer-checked) */}
              <input
                type="radio"
                name="status"
                value={option.value}
                checked={filter.status === option.value}
                onChange={() => update({ status: option.value })}
                className="peer absolute inset-0 cursor-pointer opacity-0"
              />
              <span className="inline-flex items-center gap-2 rounded-full border border-slate-900/15 bg-white px-4 py-2 text-sm font-semibold transition hover:border-brand active:scale-95 peer-checked:border-brand peer-checked:bg-teal-50 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand dark:border-white/15 dark:bg-night dark:peer-checked:bg-night-soft">
                <span className={`size-2.5 rounded-full ${option.dot}`} aria-hidden="true" />
                {option.label}
                <small className="text-slate-500 dark:text-slate-400">{counts[option.value]}</small>
              </span>
            </label>
          ))}
        </fieldset>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-900/10 pt-4 dark:border-white/10">
          <p className="font-semibold" aria-live="polite">Найдено: {resultCount} из {totalCount}</p>
          <Button variant="ghost" size="sm" onClick={onReset}>Сбросить фильтры</Button>
        </div>
      </form>
    </Card>
  )
}

import { useState } from 'react'
import type { FormEvent } from 'react'
import { Button } from '../Button'
import { Field } from '../Field'
import { Text } from '../Text'
import { Title } from '../Title'
import { useBookings } from '../../hooks/useBookings'
import type { Book } from '../../models/Book'
import type { BookingType } from '../../types/appTypes'
import { getBookingRange, isMonday } from '../../utils/dateUtils'
import { formatDate } from '../../utils/formatters'

interface ReserveFormProps {
  book: Book
  mode: BookingType
}

// Форма бронирования и очереди. Рисуется только пока окно открыто,
// поэтому её поля сбрасываются сами при каждом открытии.
export function ReserveForm({ book, mode }: ReserveFormProps) {
  const { reserve, closeDialog, visitorName, saveName, showToast } = useBookings()
  const isReserve = mode === 'reserve'
  const [name, setName] = useState(visitorName)
  const [date, setDate] = useState('')
  const [error, setError] = useState('')

  // Границы дат считаем один раз при создании формы: бронь доступна на две недели вперёд
  const [{ min: minDate, max: maxDate }] = useState(() => getBookingRange(14))

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault() // не перезагружаем страницу

    if (name.trim() === '') return setError('Укажите, как вас зовут.')

    if (isReserve) {
      if (date === '') return setError('Выберите дату визита.')
      if (date < minDate || date > maxDate) return setError('Выберите дату в ближайшие две недели.')
      if (isMonday(date)) return setError('В понедельник мы не работаем — выберите другой день.')
    }

    const trimmed = name.trim()
    saveName(trimmed)
    reserve({
      bookId: book.id,
      name: trimmed,
      date: isReserve ? date : '',
      type: mode,
      createdAt: Date.now(),
    })

    closeDialog()
    showToast(
      isReserve
        ? `Книга «${book.title}» ждёт вас: ${formatDate(date)}.`
        : `Вы в очереди на «${book.title}».`,
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4 p-6 sm:p-8">
      <Title level={2} className="text-2xl">
        {isReserve ? 'Бронирование книги' : 'Очередь на книгу'}
      </Title>
      <p className="rounded-xl bg-paper-soft p-3 dark:bg-night-soft">
        <strong>{book.title}</strong>
        <br />
        <span className="text-slate-500 dark:text-slate-400">{book.author}</span>
      </p>
      <Text>
        {isReserve
          ? 'Придите за книгой в выбранный день — мы будем держать её для вас три дня.'
          : 'Книга сейчас у другого читателя. Как только её вернут, мы напишем вам.'}
      </Text>
      <Field
        label="Ваше имя"
        value={name}
        onChange={(event) => setName(event.target.value)}
        autoComplete="name"
        autoFocus
        required
      />
      {isReserve && (
        <Field
          label="Когда придёте за книгой"
          type="date"
          value={date}
          min={minDate}
          max={maxDate}
          onChange={(event) => setDate(event.target.value)}
          hint="Работаем со вторника по воскресенье, понедельник — выходной."
          required
        />
      )}
      <p role="alert" className="min-h-6 text-sm font-semibold text-red-700 dark:text-red-400">
        {error}
      </p>
      <div className="flex flex-wrap justify-end gap-3">
        <Button variant="ghost" size="sm" onClick={closeDialog}>
          Отмена
        </Button>
        <Button size="sm" type="submit">
          {isReserve ? 'Забронировать' : 'Встать в очередь'}
        </Button>
      </div>
    </form>
  )
}

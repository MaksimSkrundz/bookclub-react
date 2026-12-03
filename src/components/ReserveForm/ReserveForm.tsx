import { useState } from 'react'
import type { FormEvent } from 'react'
import { Button } from '../Button'
import { Field } from '../Field'
import { Text } from '../Text'
import { Title } from '../Title'
import { useBookings } from '../../hooks/useBookings'
import type { Book } from '../../models/Book'
import { getBookingRange, isMonday } from '../../utils/dateUtils'

// Форма бронирования. Рисуется только пока окно открыто, поэтому её поля
// сбрасываются сами при каждом открытии
export function ReserveForm({ book }: { book: Book }) {
  const { reserve, closeDialog } = useBookings()
  const [name, setName] = useState('')
  const [date, setDate] = useState('')
  const [error, setError] = useState('')

  // Границы дат считаем один раз при создании формы (а не при каждой отрисовке).
  // Бронировать можно от сегодня и на месяц вперёд
  const [{ min: minDate, max: maxDate }] = useState(getBookingRange)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault() // не перезагружаем страницу
    if (name.trim() === '') return setError('Введите имя.')
    if (date === '') return setError('Выберите дату.')
    if (isMonday(date)) return setError('В понедельник у нас выходной, выберите другой день.')

    reserve({ bookId: book.id, name: name.trim(), date })
    closeDialog()
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4 p-6 sm:p-8">
      <Title level={2} className="text-2xl">Бронирование книги</Title>
      <p className="rounded-xl bg-paper-soft p-3 dark:bg-night-soft">
        <strong>{book.title}</strong>
        <br />
        <span className="text-slate-500 dark:text-slate-400">{book.author}</span>
      </p>
      <Text>Придите за книгой в выбранный день: мы будем держать её для вас три дня.</Text>
      <Field label="Ваше имя" value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" required />
      <Field
        label="Когда придёте за книгой"
        type="date"
        value={date}
        min={minDate}
        max={maxDate}
        onChange={(event) => setDate(event.target.value)}
        hint="Работаем со вторника по воскресенье."
        required
      />
      <p role="alert" className="min-h-6 text-sm font-semibold text-red-700 dark:text-red-400">{error}</p>
      <div className="flex flex-wrap justify-end gap-3">
        <Button variant="ghost" size="sm" onClick={closeDialog}>Отмена</Button>
        <Button size="sm" type="submit">Забронировать</Button>
      </div>
    </form>
  )
}
import { useState } from 'react'
import type { FormEvent } from 'react'
import { Aside } from '../components/Aside'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { Field } from '../components/Field'
import { Link } from '../components/Link'
import { Main } from '../components/Main'
import { PageLayout } from '../components/PageLayout'
import { Text } from '../components/Text'
import { Title } from '../components/Title'
import { useBookings } from '../hooks/useBookings'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useLocalStorage } from '../hooks/useLocalStorage'
import type { Application } from '../types/appTypes'

// Простая проверка адреса почты: что-то@что-то.что-то
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Страница вступления в клуб: форма заявки
export function JoinPage() {
  useDocumentTitle('Регистрация')
  const [applications, setApplications] = useLocalStorage<Application[]>('bookclub:applications', [])
  const { saveName } = useBookings()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [agree, setAgree] = useState(false)
  const [error, setError] = useState('')
  const [sent, setSent] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSent('')
    if (name.trim() === '') return setError('Введите имя.')
    if (!EMAIL_PATTERN.test(email)) return setError('Проверьте адрес электронной почты.')
    if (!agree) return setError('Подтвердите согласие на письма о встречах.')

    const trimmed = name.trim()
    // Сохраняем заявку и имя: имя потом подставляется в форму бронирования
    setApplications([...applications, { name: trimmed, email, createdAt: new Date().toISOString() }])
    saveName(trimmed)
    setName('')
    setEmail('')
    setAgree(false)
    setError('')
    setSent(`Спасибо, ${trimmed}! Заявка принята, мы напишем вам в течение двух дней.`)
  }

  return (
    <PageLayout
      aside={
        <Aside label="Что дальше">
          <Card as="section">
            <Title level={3} className="mb-2 text-xl">Что дальше</Title>
            <Text variant="muted">Мы напишем вам на почту и расскажем, когда ближайшая встреча.</Text>
          </Card>
        </Aside>
      }
    >
      <Main>
        <header>
          <Title level={1}>Регистрация в клубе</Title>
          <Text variant="lead" className="mt-3 mb-6">
            Членство бесплатное. Заполните форму, и мы напишем вам в течение двух дней.
          </Text>
        </header>

        <Card as="section" className="sm:p-8">
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <Field label="Ваше имя" value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" required />
            <Field label="Электронная почта" type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" required />
            <div className="flex items-center gap-3">
              <input id="agree" type="checkbox" checked={agree} onChange={(event) => setAgree(event.target.checked)} className="size-5 accent-brand" required />
              <label htmlFor="agree">Согласен получать письма о встречах</label>
            </div>
            {/* Сообщение об ошибке или об успехе. role нужен для скринридеров */}
            {error && <p role="alert" className="font-semibold text-red-700 dark:text-red-400">{error}</p>}
            {sent && <p role="status" className="font-semibold text-green-700 dark:text-green-400">{sent}</p>}
            <Button type="submit" className="w-full sm:w-auto">Отправить заявку</Button>
            <p className="text-slate-500 dark:text-slate-400">
              Уже есть аккаунт? <Link href="#/login">Авторизация</Link>
            </p>
          </form>
        </Card>
      </Main>
    </PageLayout>
  )
}

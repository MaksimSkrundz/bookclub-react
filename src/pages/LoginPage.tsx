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

// Страница авторизации. Пока это прототип без серверной части:
// форма проверена браузером и показывает поясняющее сообщение.
export function LoginPage() {
  useDocumentTitle('Авторизация')
  const { visitorName } = useBookings()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setMessage('Форма работает как прототип: проверка пароля появится вместе с серверной частью.')
    setEmail('')
    setPassword('')
  }

  return (
    <PageLayout
      aside={
        <Aside label="Регистрация">
          <Card as="section">
            <Title level={3} className="mb-2 text-xl">Впервые у нас?</Title>
            <Text variant="muted" className="mb-4">Членство бесплатное, регистрация занимает минуту.</Text>
            <Link href="#/join" variant="button-outline" className="w-full">Регистрация</Link>
          </Card>
        </Aside>
      }
    >
      <Main>
        <header>
          <Title level={1}>Авторизация</Title>
          <Text variant="lead" className="mt-3 mb-6">
            Введите почту и пароль, чтобы войти в клуб.
            {visitorName && ` Мы помним, что вас зовут ${visitorName}.`}
          </Text>
        </header>

        <Card as="section" className="sm:p-8">
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <Field
              label="Электронная почта"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
              required
            />
            <Field
              label="Пароль"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              minLength={6}
              autoComplete="current-password"
              required
            />
            <Button type="submit" className="w-full sm:w-auto">Войти</Button>
            {/* role="status": скринридер прочитает сообщение, даже если оно появилось позже */}
            <p role="status" className="font-semibold text-green-700 empty:hidden dark:text-green-400">{message}</p>
            <p className="text-slate-500 dark:text-slate-400">
              Ещё нет аккаунта? <Link href="#/join">Регистрация</Link>
            </p>
          </form>
        </Card>
      </Main>
    </PageLayout>
  )
}

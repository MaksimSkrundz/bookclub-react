import { Aside } from '../components/Aside'
import { Card } from '../components/Card'
import { Link } from '../components/Link'
import { Main } from '../components/Main'
import { PageLayout } from '../components/PageLayout'
import { Text } from '../components/Text'
import { Title } from '../components/Title'
import { SCHEDULE } from '../data/schedule'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

// Страница «Расписание»: регулярные встречи клуба и контакты
export function SchedulePage() {
  useDocumentTitle('Расписание')

  return (
    <PageLayout
      aside={
        <Aside label="Контакты и приглашение">
          <Card as="section">
            <Title level={3} className="mb-2 text-xl">Контакты</Title>
            <address className="not-italic">ул. Ожешко, 22<br />skrundzmaksim@gmail.com</address>
            <Text variant="muted" className="mt-2">Работаем со вторника по воскресенье, с 11:00 до 20:00.</Text>
          </Card>
          <Card as="section">
            <Title level={3} className="mb-2 text-xl">Хотите к нам?</Title>
            <Text variant="muted" className="mb-4">Оставьте заявку, это займёт минуту.</Text>
            <Link href="#/join" variant="button">Вступить в клуб</Link>
          </Card>
        </Aside>
      }
    >
      <Main>
        <header>
          <Title level={1}>Расписание</Title>
          <Text variant="lead" className="mt-3 mb-6">
            Когда и где мы собираемся. Все встречи проходят по адресу ул. Ожешко, 22.
          </Text>
        </header>

        <ul className="space-y-3">
          {SCHEDULE.map((item) => (
            <li key={item.when} className="rounded-xl border-l-4 border-brand bg-white px-4 py-3 shadow-sm dark:bg-night-card">
              <strong>{item.when}</strong> — {item.text}
            </li>
          ))}
        </ul>
      </Main>
    </PageLayout>
  )
}

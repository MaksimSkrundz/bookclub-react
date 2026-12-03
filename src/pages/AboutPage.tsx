import { Aside } from '../components/Aside'
import { Card } from '../components/Card'
import { Icon } from '../components/Icon'
import { Link } from '../components/Link'
import { Main } from '../components/Main'
import { PageLayout } from '../components/PageLayout'
import { Section } from '../components/Section'
import { Text } from '../components/Text'
import { Title } from '../components/Title'
import { FAQ, MEETING, RULES, TIMELINE, VALUES } from '../data/clubInfo'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

// Страница «О клубе»: история, ценности, правила, частые вопросы
export function AboutPage() {
  useDocumentTitle('О клубе')

  return (
    <PageLayout
      aside={
        <Aside label="Контакты">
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
          <Title level={1}>О клубе</Title>
          <Text variant="lead" className="mt-3 max-w-3xl">
            «Закладка» — небольшой клуб для тех, кто любит читать и разговаривать о прочитанном. У нас нет экзаменов
            и обязательной программы: только книги, чай и хорошая компания.
          </Text>
        </header>

        <Section title="Наша история">
          <Card as="article" className="sm:p-8">
            <Text>
              Клуб появился в 2024 году, когда несколько друзей решили обменяться книгами. Сейчас у «Закладки» есть
              читальный зал и постоянная компания читателей.
            </Text>
            {/* Нумерованный список: вертикальная линия слева и точка у каждого пункта */}
            <ol className="ml-3 mt-6 space-y-5 border-l-2 border-brand/30 pl-8">
              {TIMELINE.map((item) => (
                <li key={item.year} className="relative">
                  <span className="absolute -left-[39px] top-1.5 size-3 rounded-full bg-brand ring-4 ring-white dark:ring-night-card" aria-hidden="true" />
                  <strong className="block font-serif text-lg">{item.year}</strong>
                  {item.text}
                </li>
              ))}
            </ol>
          </Card>
        </Section>

        <Section title="Что для нас важно">
          <div className="grid gap-4 sm:grid-cols-2">
            {VALUES.map((value) => (
              <Card as="article" key={value.title}>
                <div className="mb-3 grid size-12 place-items-center rounded-xl bg-teal-50 text-2xl dark:bg-night-soft" aria-hidden="true">
                  {value.emoji}
                </div>
                <Title level={3}>{value.title}</Title>
                <Text>{value.text}</Text>
              </Card>
            ))}
          </div>
        </Section>

        <Section title="Как проходит встреча">
          <Card as="article">
            <ol className="space-y-4">
              {MEETING.map((step) => (
                <li key={step.time} className="flex flex-col gap-1 sm:flex-row sm:gap-4">
                  <time className="w-14 shrink-0 font-serif text-lg font-bold text-brand dark:text-teal-300">{step.time}</time>
                  <div>
                    <strong>{step.title}</strong> {step.text}
                  </div>
                </li>
              ))}
            </ol>
          </Card>
        </Section>

        <Section title="Правила клуба">
          <Card as="article">
            <ul className="grid gap-3 md:grid-cols-2">
              {RULES.map((rule) => (
                <li key={rule} className="flex gap-3">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-green-100 text-green-700 dark:bg-green-400/15 dark:text-green-400">
                    <Icon name="check" size={14} />
                  </span>
                  {rule}
                </li>
              ))}
            </ul>
          </Card>
        </Section>

        <Section title="Частые вопросы">
          <div className="space-y-3">
            {FAQ.map((item) => (
              <details key={item.question} className="rounded-xl border border-slate-900/10 bg-white px-5 py-3 shadow-sm open:border-brand dark:border-white/10 dark:bg-night-card">
                <summary className="cursor-pointer font-semibold marker:text-brand">{item.question}</summary>
                <Text variant="muted" className="mt-2">{item.answer}</Text>
              </details>
            ))}
          </div>
        </Section>
      </Main>
    </PageLayout>
  )
}

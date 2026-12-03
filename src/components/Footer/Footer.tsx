import { Logo } from '../Logo'
import { Text } from '../Text'
import { Title } from '../Title'
import { CONTAINER } from '../../utils/classNames'
import { cx } from '../../utils/helperFunctions'

// Подвал сайта: описание клуба и контакты
export function Footer() {
  return (
    <footer className="mt-12 border-t border-slate-900/10 bg-white py-10 dark:border-white/10 dark:bg-night-card">
      <div className={cx(CONTAINER)}>
        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            <Logo />
            <Text variant="muted" className="mt-3 max-w-sm">
              Небольшая библиотека и встречи раз в две недели. Приходите с книгой или за книгой.
            </Text>
          </div>
          <div>
            <Title level={3} className="mb-3">Контакты</Title>
            <address className="not-italic">
              ул. Ожешко, 22
              <br />
              skrundzmaksim@gmail.com
            </address>
            <Text variant="muted" className="mt-2">Вт–Вс, 11:00–20:00. Понедельник — выходной.</Text>
          </div>
        </div>
        <p className="mt-8 border-t border-slate-900/10 pt-5 text-sm text-slate-500 dark:border-white/10 dark:text-slate-400">
          © 2026 Книжный клуб «Закладка»
        </p>
      </div>
    </footer>
  )
}

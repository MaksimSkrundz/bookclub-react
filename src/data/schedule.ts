// Расписание регулярных встреч клуба
export interface ScheduleItem {
  when: string
  text: string
}

export const SCHEDULE: ScheduleItem[] = [
  { when: 'Четверг, 19:00', text: 'обсуждение книги месяца.' },
  { when: 'Суббота, 12:00', text: 'день обмена книгами.' },
  { when: 'Первая среда месяца, 18:00', text: 'вечер «Читаем вслух».' },
]

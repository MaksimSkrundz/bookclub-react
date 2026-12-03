// Дата в формате ГГГГ-ММ-ДД (так её понимает <input type="date">)
export function toISODate(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

// Новая дата со сдвигом на заданное число дней
export function addDays(date: Date, days: number): Date {
  const result = new Date(date)
  result.setDate(result.getDate() + days)
  return result
}

// Понедельник в клубе выходной
export function isMonday(iso: string): boolean {
  return new Date(`${iso}T00:00:00`).getDay() === 1
}

// Границы дат для бронирования: от сегодняшнего дня до дня через `days` дней
export function getBookingRange(days = 30): { min: string; max: string } {
  const today = new Date()
  return { min: toISODate(today), max: toISODate(addDays(today, days)) }
}
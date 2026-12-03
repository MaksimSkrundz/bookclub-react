// Работа с localStorage. Все обращения обёрнуты в try/catch:
// хранилище может быть недоступно (приватный режим) или содержать повреждённые данные

// Читает значение по ключу. Если его нет или оно повреждено, возвращает fallback
export function loadJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw === null ? fallback : (JSON.parse(raw) as T)
  } catch {
    return fallback
  }
}

// Записывает значение по ключу в виде JSON
export function saveJSON(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Хранилище недоступно: приложение продолжает работать без сохранения
  }
}

// Читает обычную строку (например, сохранённое имя посетителя)
export function loadString(key: string, fallback = ''): string {
  try {
    return localStorage.getItem(key) ?? fallback
  } catch {
    return fallback
  }
}

// Записывает обычную строку
export function saveString(key: string, value: string): void {
  try {
    localStorage.setItem(key, value)
  } catch {
    // Хранилище недоступно: приложение продолжает работать без сохранения
  }
}

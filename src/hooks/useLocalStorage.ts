import { useEffect, useState } from 'react'
import { loadJSON, saveJSON } from '../services/storageService'

// Как useState, но значение сохраняется в localStorage и переживает перезагрузку страницы
export function useLocalStorage<T>(key: string, initial: T) {
  // Начальное значение читаем из хранилища только один раз (функция в useState)
  const [value, setValue] = useState<T>(() => loadJSON<T>(key, initial))

  // При каждом изменении значения записываем его в хранилище
  useEffect(() => {
    saveJSON(key, value)
  }, [key, value])

  return [value, setValue] as const
}

import { useId } from 'react'
import type { ComponentPropsWithoutRef } from 'react'
import { INPUT } from '../../utils/classNames'
import { cx } from '../../utils/helperFunctions'

interface FieldProps extends ComponentPropsWithoutRef<'input'> {
  label: string
  hint?: string // подсказка под полем
}

// Поле формы: подпись + input. Подпись связана с полем через htmlFor и id
export function Field({ label, hint, id, className, ...rest }: FieldProps) {
  const autoId = useId()
  const inputId = id ?? autoId
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={inputId} className="font-semibold">
        {label}
      </label>
      <input id={inputId} className={cx(INPUT, className)} {...rest} />
      {hint && <p className="text-sm text-slate-500 dark:text-slate-400">{hint}</p>}
    </div>
  )
}

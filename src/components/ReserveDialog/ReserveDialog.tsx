import { useEffect, useRef } from 'react'
import { ReserveForm } from '../ReserveForm'
import { useBookings } from '../../hooks/useBookings'

// Модальное окно бронирования на базе нативного <dialog>
export function ReserveDialog() {
  const { dialogBook, dialogMode, closeDialog } = useBookings()
  const dialogRef = useRef<HTMLDialogElement>(null)

  // Открываем или закрываем окно, когда меняется выбранная книга
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (dialogBook && !dialog.open) dialog.showModal()
    if (!dialogBook && dialog.open) dialog.close()
  }, [dialogBook, dialogMode])

  return (
    <dialog
      ref={dialogRef}
      onClose={closeDialog} // срабатывает и при нажатии Esc
      onClick={(event) => {
        // Клик по затемнённому фону (сам <dialog>, а не его содержимое) закрывает окно
        if (event.target === event.currentTarget) closeDialog()
      }}
      className="m-auto w-[min(460px,calc(100vw-2rem))] rounded-2xl border border-slate-900/10 bg-white p-0 text-slate-800 shadow-2xl backdrop:bg-black/50 backdrop:backdrop-blur-sm dark:border-white/10 dark:bg-night-card dark:text-slate-100"
    >
      {/* key заставляет React создавать форму заново для каждой книги и режима */}
      {dialogBook && (
        <ReserveForm key={`${dialogBook.id}-${dialogMode}`} book={dialogBook} mode={dialogMode} />
      )}
    </dialog>
  )
}

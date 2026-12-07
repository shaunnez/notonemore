import { useEffect, useId, useRef, type ReactNode } from 'react'
import { X } from 'lucide-react'
import { QuickExit } from './QuickExit'

type Props = {
  title: string
  onClose: () => void
  /** Classes for the panel: background, text colour and corner shape. */
  panelClass: string
  /** Classes for the title. */
  headingClass: string
  children: ReactNode
}

/** A pop-up window over the page. The Escape key, the Close button and a click outside close it. */
export function Modal({ title, onClose, panelClass, headingClass, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = ref.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(event) => {
        // The dialog element itself is only hit by a click on the dark area around the panel.
        if (event.target === ref.current) onClose()
      }}
      className={`m-auto max-h-[calc(100dvh-2rem)] w-[min(48rem,calc(100vw-2rem))] overflow-y-auto shadow-2xl backdrop:bg-black/60 ${panelClass}`}
    >
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <h2 id={titleId} className={`text-3xl leading-tight font-bold ${headingClass}`}>
            {title}
          </h2>
          <button type="button" aria-label="Close" onClick={onClose} className="cursor-pointer rounded-full p-1 hover:bg-black/10">
            <X className="h-7 w-7" aria-hidden="true" />
          </button>
        </div>
        {children}
      </div>
      {/* An open dialog blocks the rest of the page, so the dialog has its own quick exit button. */}
      <QuickExit />
    </dialog>
  )
}

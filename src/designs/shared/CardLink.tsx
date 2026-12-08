import type { ReactNode } from 'react'
import type { InvolveCard } from './getInvolved'
import { modalFor, type InvolveModal } from './modalTypes'

type Props = {
  card: InvolveCard
  className?: string
  /** Opens the contact form, the share window or the donate window. */
  onOpen: (modal: InvolveModal) => void
  children: ReactNode
}

/** Makes a card do its action: open the contact form, the share window or the donate window. */
export function CardLink({ card, className, onOpen, children }: Props) {
  const modal = modalFor(card.action, card.title)
  return (
    <button type="button" className={`${className} cursor-pointer text-left`} onClick={() => onOpen(modal)}>
      {children}
    </button>
  )
}

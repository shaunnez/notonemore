import type { ReactNode } from 'react'
import type { InvolveCard } from './getInvolved'
import type { InvolveModal } from './modalTypes'

type Props = {
  card: InvolveCard
  className?: string
  /** Opens the contact form or the share window. */
  onOpen: (modal: InvolveModal) => void
  children: ReactNode
}

/** Makes a card do its action: open the contact form or open the share window. */
export function CardLink({ card, className, onOpen, children }: Props) {
  const modal: InvolveModal = card.action === 'share' ? { kind: 'share' } : { kind: 'contact', topic: card.title }
  return (
    <button type="button" className={`${className} cursor-pointer text-left`} onClick={() => onOpen(modal)}>
      {children}
    </button>
  )
}

import { voicesCta } from './copy'
import { foundingSupporter, involveCards, voiceActions, type Action } from './getInvolved'

/** Which pop-up window is open: the contact form with a topic chosen, the share window or the donate window. */
export type InvolveModal = { kind: 'contact'; topic: string } | { kind: 'share' } | { kind: 'donate' }

/** The pop-up window that a card or tile opens. */
export function modalFor(action: Action, title: string): InvolveModal {
  if (action === 'share') return { kind: 'share' }
  if (action === 'donate') return { kind: 'donate' }
  return { kind: 'contact', topic: title }
}

/** The look of the pop-up windows. Each value is a list of CSS classes. */
export type ModalTheme = {
  panel: string
  heading: string
  /** The main button, e.g. "Send". */
  button: string
  /** Text boxes and the drop-down list. */
  field: string
}

/** The choices in the "How do you want to help?" list. */
export const contactTopics = [
  ...new Set([
    ...involveCards.filter((card) => card.action === 'contact').map((card) => card.title),
    ...voiceActions.filter((tile) => tile.action === 'contact').map((tile) => tile.title),
    foundingSupporter.title,
    voicesCta.button,
  ]),
]

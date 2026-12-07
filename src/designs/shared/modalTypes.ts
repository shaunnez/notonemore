import { voicesCta } from './copy'
import { foundingSupporter, involveCards } from './getInvolved'

/** Which pop-up window is open: the contact form with a topic chosen, or the share window. */
export type InvolveModal = { kind: 'contact'; topic: string } | { kind: 'share' }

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
  ...involveCards.filter((card) => card.action === 'contact').map((card) => card.title),
  foundingSupporter.title,
  voicesCta.button,
]

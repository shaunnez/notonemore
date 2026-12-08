import { ContactModal } from './ContactModal'
import { DonateModal } from './DonateModal'
import type { InvolveModal, ModalTheme } from './modalTypes'
import { ShareModal } from './ShareModal'

type Props = { open: InvolveModal | null; theme: ModalTheme; onClose: () => void }

/** Shows the pop-up window that a "Get Involved" card or a tile opened, if one is open. */
export function InvolveModals({ open, theme, onClose }: Props) {
  if (open?.kind === 'contact') return <ContactModal topic={open.topic} theme={theme} onClose={onClose} />
  if (open?.kind === 'share') return <ShareModal theme={theme} onClose={onClose} />
  if (open?.kind === 'donate') return <DonateModal theme={theme} onClose={onClose} />
  return null
}

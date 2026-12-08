import { Modal } from '../../components/Modal'
import type { ModalTheme } from './modalTypes'

type Props = { theme: ModalTheme; onClose: () => void }

/** The "Donate" window. The Give a Little page is not ready yet, so the window says so. */
export function DonateModal({ theme, onClose }: Props) {
  return (
    <Modal title="Donate" onClose={onClose} panelClass={theme.panel} headingClass={theme.heading}>
      <p className="mt-4 text-xl leading-snug">The Give a Little page for our brave little girl is coming soon.</p>
      <button type="button" onClick={onClose} className={`mt-6 cursor-pointer px-6 py-3 text-lg ${theme.button}`}>
        Close
      </button>
    </Modal>
  )
}

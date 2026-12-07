import { X } from 'lucide-react'

/**
 * Lets a visitor leave the site at once, for example if another person comes into the room.
 * It replaces this page in the browser history, so the Back button does not return to the site.
 * It does not clear the browser history.
 */
export function QuickExit() {
  return (
    <button
      type="button"
      title="Leave this site now"
      onClick={() => window.location.replace('https://www.google.co.nz')}
      className="fixed right-4 bottom-4 z-50 flex cursor-pointer items-center gap-2 rounded-full border-2 border-white bg-black px-5 py-3 font-sans text-lg font-semibold text-white shadow-lg hover:bg-neutral-800"
    >
      Quick exit <X className="h-5 w-5" aria-hidden="true" />
    </button>
  )
}

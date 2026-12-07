import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { forgetEditPassword, savedEditPassword, subscribeToEditPassword } from './editPassword'

// Edit mode is temporary. It lets the client change text on the page before the site goes live.
// The server (server.js) makes a GitHub issue from the changes, and the site-update workflow publishes it.

type Change = { before: string; after: string }
type Status = 'idle' | 'sending' | 'sent' | 'failed'

/** The text of an element as the visitor sees it. A line break in the page is a line break in the text. */
function readText(element: HTMLElement): string {
  return (element.innerText ?? element.textContent ?? '').trim()
}

/** Finds the element whose text a click at "target" edits: the nearest element that has text of its own. */
function findEditable(target: EventTarget | null): HTMLElement | null {
  if (!(target instanceof HTMLElement)) return null
  if (target.closest('[data-edit-ui], input, textarea, select, dialog')) return null
  for (let element: HTMLElement | null = target; element && element !== document.body; element = element.parentElement) {
    const hasOwnText = [...element.childNodes].some((node) => node.nodeType === Node.TEXT_NODE && node.textContent?.trim())
    if (hasOwnText) return element
  }
  return null
}

/** Shows the edit bar if the client entered the edit password on /edit. */
export function EditMode() {
  const password = useSyncExternalStore(subscribeToEditPassword, savedEditPassword)
  if (!password) return null
  return <EditBar password={password} onExit={forgetEditPassword} />
}

function EditBar({ password, onExit }: { password: string; onExit: () => void }) {
  // The first text of each element that the client selected.
  const originals = useRef(new Map<HTMLElement, string>())
  // The HTML of the element that is in edit now, as it was before the edit. The Escape key puts it back.
  const htmlBeforeEdit = useRef('')
  const [changes, setChanges] = useState<Change[]>([])
  const [paused, setPaused] = useState(false)
  const [status, setStatus] = useState<Status>('idle')

  // While edit mode is on, a click on text edits the text. Links and buttons do not act.
  useEffect(() => {
    if (paused) return
    let hovered: HTMLElement | null = null
    const hover = (element: HTMLElement | null) => {
      hovered?.removeAttribute('data-edit-hover')
      hovered = element
      hovered?.setAttribute('data-edit-hover', '')
    }

    const finishEdit = (element: HTMLElement) => {
      element.removeAttribute('contenteditable')
      const list: Change[] = []
      for (const [edited, before] of originals.current) {
        const after = readText(edited)
        edited.toggleAttribute('data-edit-changed', after !== before)
        if (after !== before) list.push({ before, after })
      }
      setChanges(list)
      setStatus('idle')
    }

    const onMouseOver = (event: MouseEvent) => hover(findEditable(event.target))

    const onClick = (event: MouseEvent) => {
      if (event.target instanceof Element && event.target.closest('[data-edit-ui], dialog')) return
      event.preventDefault()
      event.stopPropagation()
      const element = findEditable(event.target)
      if (!element || element.hasAttribute('contenteditable')) return
      if (!originals.current.has(element)) originals.current.set(element, readText(element))
      htmlBeforeEdit.current = element.innerHTML
      element.setAttribute('contenteditable', 'plaintext-only')
      element.focus()
    }

    const onFocusOut = (event: FocusEvent) => {
      if (event.target instanceof HTMLElement && originals.current.has(event.target)) finishEdit(event.target)
    }

    const onKeyDown = (event: KeyboardEvent) => {
      const element = event.target
      if (!(element instanceof HTMLElement) || !element.hasAttribute('contenteditable')) return
      if (event.key === 'Enter') {
        event.preventDefault()
        element.blur()
      } else if (event.key === 'Escape') {
        element.innerHTML = htmlBeforeEdit.current
        element.blur()
      } else if (event.key === ' ' && element.closest('button')) {
        // A browser can read a space in a button as a click. Type the space as text.
        event.preventDefault()
        document.execCommand('insertText', false, ' ')
      }
    }

    document.documentElement.classList.add('edit-mode')
    document.addEventListener('mouseover', onMouseOver)
    document.addEventListener('click', onClick, true)
    document.addEventListener('focusout', onFocusOut)
    document.addEventListener('keydown', onKeyDown, true)
    return () => {
      hover(null)
      document.documentElement.classList.remove('edit-mode')
      document.removeEventListener('mouseover', onMouseOver)
      document.removeEventListener('click', onClick, true)
      document.removeEventListener('focusout', onFocusOut)
      document.removeEventListener('keydown', onKeyDown, true)
    }
  }, [paused])

  async function send() {
    setStatus('sending')
    try {
      const response = await fetch('/api/edit/changes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password, page: window.location.pathname, changes }),
      })
      if (response.status === 403) return onExit()
      if (!response.ok) throw new Error(`The server refused the changes (HTTP ${response.status}).`)
      // The sent text is now the text to compare with.
      for (const element of originals.current.keys()) element.removeAttribute('data-edit-changed')
      originals.current.clear()
      setChanges([])
      setStatus('sent')
    } catch (error) {
      console.error('Edit mode did not send the changes.', error)
      setStatus('failed')
    }
  }

  const button = 'cursor-pointer rounded-md px-3 py-1.5 font-semibold disabled:cursor-not-allowed disabled:opacity-50'

  return (
    <div
      data-edit-ui
      role="region"
      aria-label="Edit mode"
      className="fixed bottom-4 left-4 z-50 max-w-[min(34rem,calc(100vw-2rem))] rounded-xl border-2 border-white bg-black p-4 font-sans text-base text-white shadow-lg"
    >
      <p className="text-lg font-semibold">Edit mode</p>
      <p className="leading-snug text-white/85">
        {paused
          ? 'Editing is paused. Links and buttons work.'
          : 'Select text to change it. Then select another place on the page.'}
      </p>
      {status === 'sent' && (
        <p role="status" className="mt-2 rounded-md bg-green-800 p-2 leading-snug">
          Sent. The site shows your changes in about 5 minutes. Then reload the page.
        </p>
      )}
      {status === 'failed' && (
        <p role="alert" className="mt-2 rounded-md bg-red-800 p-2 leading-snug">
          Your changes were not sent. Select “Send changes” again.
        </p>
      )}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={send}
          disabled={changes.length === 0 || status === 'sending'}
          className={`${button} bg-white text-black`}
        >
          {status === 'sending' ? 'Sending…' : `Send changes (${changes.length})`}
        </button>
        <button type="button" onClick={() => setPaused(!paused)} className={`${button} border border-white/60`}>
          {paused ? 'Continue editing' : 'Pause editing'}
        </button>
        <button type="button" onClick={onExit} className={`${button} border border-white/60`}>
          Leave edit mode
        </button>
      </div>
    </div>
  )
}

import { useEffect, useRef, useState, useSyncExternalStore, type ChangeEvent } from 'react'
import { DescribeChanges } from './DescribeChanges'
import { forgetEditPassword, savedEditPassword, subscribeToEditPassword } from './editPassword'
import { bestPhotoSize, toJpeg } from './photo'

// Edit mode is temporary. It lets the client change text and photos on the page before the site goes live.
// The server (server.js) makes a GitHub issue from the text changes, and the site-update workflow publishes it.
// The client can also describe a change in words. That becomes a GitHub issue too.
// The server puts each new photo in public/images/ in place of the old photo.

type Change = { before: string; after: string }
type NewPhoto = { path: string; data: string }
type Status = 'idle' | 'sending' | 'sent' | 'failed' | 'photo-not-read'

// The server replaces only a JPEG photo in public/images/. server.js has the same rule.
const PHOTO_PATH = /^\/images\/[\w-]+\.jpg$/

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

/**
 * Finds the site photo at the pointer. The hero photo is behind its text, so this looks through the layers
 * of the section that the pointer is in.
 */
function findPhoto(event: MouseEvent): HTMLImageElement | null {
  const { target } = event
  if (!(target instanceof Element) || target.closest('[data-edit-ui], dialog')) return null
  const section = target.closest('section')
  const layers = target instanceof HTMLImageElement ? [target] : (document.elementsFromPoint?.(event.clientX, event.clientY) ?? [])
  for (const layer of layers) {
    const inSameSection = layer === target || section?.contains(layer)
    if (layer instanceof HTMLImageElement && inSameSection && PHOTO_PATH.test(new URL(layer.src).pathname)) return layer
  }
  return null
}

/** The size of a file in KB, as text. */
function kilobytes(bytes: number): string {
  return `${Math.max(1, Math.round(bytes / 1024)).toLocaleString('en-NZ')} KB`
}

async function post(url: string, body: object): Promise<Response> {
  return fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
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
  // The new photo for each photo that the client replaced.
  const photos = useRef(new Map<HTMLImageElement, NewPhoto>())
  const photoTarget = useRef<HTMLImageElement | null>(null)
  const fileInput = useRef<HTMLInputElement>(null)
  const [photoCount, setPhotoCount] = useState(0)
  // What the client must know about the photo that the pointer is on, or about the photo that the client chose.
  const [photoNote, setPhotoNote] = useState('')
  const [changes, setChanges] = useState<Change[]>([])
  const [paused, setPaused] = useState(false)
  const [describing, setDescribing] = useState(false)
  const [status, setStatus] = useState<Status>('idle')

  // While edit mode is on, a click on text edits the text and a click on a photo replaces the photo.
  // Links and buttons do not act.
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

    const photoAt = (event: MouseEvent): HTMLImageElement | null =>
      [...photos.current.keys()].find((photo) => photo === event.target) ?? findPhoto(event)

    const onMouseOver = (event: MouseEvent) => {
      const text = findEditable(event.target)
      const photo = text ? null : photoAt(event)
      hover(text ?? photo ?? null)
      if (photo) {
        const { width, height } = bestPhotoSize(photoPath(photo))
        setPhotoNote(`Best size for this photo: ${width} x ${height} pixels or larger. A larger photo is made smaller for you.`)
      }
    }

    const onClick = (event: MouseEvent) => {
      if (event.target instanceof Element && event.target.closest('[data-edit-ui], dialog')) return
      event.preventDefault()
      event.stopPropagation()
      const element = findEditable(event.target)
      if (!element) {
        photoTarget.current = photoAt(event)
        if (photoTarget.current) fileInput.current?.click()
        return
      }
      if (element.hasAttribute('contenteditable')) return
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

  /** The path of a site photo. A replaced photo keeps the path of the photo that it replaces. */
  function photoPath(image: HTMLImageElement): string {
    return photos.current.get(image)?.path ?? new URL(image.src).pathname
  }

  /** Shows the photo that the client chose in place of the old photo, and keeps it for "Send changes". */
  async function choosePhoto(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    const image = photoTarget.current
    // An empty value lets the client choose the same file again.
    event.target.value = ''
    if (!file || !image) return
    try {
      const path = photoPath(image)
      const best = bestPhotoSize(path)
      const jpeg = await toJpeg(file, best)
      photos.current.set(image, { path, data: jpeg.data })
      image.src = `data:image/jpeg;base64,${jpeg.data}`
      const isSmall = jpeg.width < best.width || jpeg.height < best.height
      setPhotoNote(
        `Your file was ${kilobytes(file.size)}. The new photo is ${jpeg.width} x ${jpeg.height} pixels and ${kilobytes(jpeg.bytes)}.` +
          (isSmall ? ` It is smaller than the best size (${best.width} x ${best.height} pixels), so it can look unclear.` : ''),
      )
      image.setAttribute('data-edit-changed', '')
      setPhotoCount(photos.current.size)
      setStatus('idle')
    } catch (error) {
      console.error('Edit mode could not read the photo file.', error)
      setStatus('photo-not-read')
    }
  }

  async function send() {
    setStatus('sending')
    try {
      // Photos go first. Each one is a commit, and the text changes must start from the newest commit.
      for (const [image, photo] of photos.current) {
        const response = await post('/api/edit/photo', { password, ...photo })
        if (response.status === 403) return onExit()
        if (!response.ok) throw new Error(`The server refused the photo ${photo.path} (HTTP ${response.status}).`)
        photos.current.delete(image)
        image.removeAttribute('data-edit-changed')
      }
      if (changes.length > 0) {
        const response = await post('/api/edit/changes', { password, page: window.location.pathname, changes })
        if (response.status === 403) return onExit()
        if (!response.ok) throw new Error(`The server refused the changes (HTTP ${response.status}).`)
        // The sent text is now the text to compare with.
        for (const element of originals.current.keys()) element.removeAttribute('data-edit-changed')
        originals.current.clear()
        setChanges([])
      }
      setStatus('sent')
    } catch (error) {
      console.error('Edit mode did not send the changes.', error)
      setStatus('failed')
    } finally {
      setPhotoCount(photos.current.size)
    }
  }

  const changeCount = changes.length + photoCount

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
          : 'Select text to change it. Select a photo to replace it.'}
      </p>
      {photoNote && !paused && <p className="mt-2 rounded-md bg-white/15 p-2 leading-snug">{photoNote}</p>}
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
      {status === 'photo-not-read' && (
        <p role="alert" className="mt-2 rounded-md bg-red-800 p-2 leading-snug">
          The photo file did not open. Use a JPEG or PNG photo.
        </p>
      )}
      <input
        ref={fileInput}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        aria-label="New photo"
        className="hidden"
        onChange={choosePhoto}
      />
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={send}
          disabled={changeCount === 0 || status === 'sending'}
          className={`${button} bg-white text-black`}
        >
          {status === 'sending' ? 'Sending…' : `Send changes (${changeCount})`}
        </button>
        <button type="button" onClick={() => setPaused(!paused)} className={`${button} border border-white/60`}>
          {paused ? 'Continue editing' : 'Pause editing'}
        </button>
        <button type="button" onClick={() => setDescribing(true)} className={`${button} border border-white/60`}>
          Describe changes
        </button>
        <button type="button" onClick={onExit} className={`${button} border border-white/60`}>
          Leave edit mode
        </button>
      </div>
      {describing && (
        <DescribeChanges
          password={password}
          onClose={() => setDescribing(false)}
          onSent={() => {
            setDescribing(false)
            setStatus('sent')
          }}
          onWrongPassword={onExit}
        />
      )}
    </div>
  )
}

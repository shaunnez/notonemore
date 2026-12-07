import { useId, useState, type FormEvent } from 'react'
import { Modal } from '../components/Modal'

// server.js has the same limit.
const MAX_REQUEST_LENGTH = 5000

type Props = {
  password: string
  onClose: () => void
  /** The server made an issue from the request. */
  onSent: () => void
  /** The server refused the edit password. */
  onWrongPassword: () => void
}

/** A window where the client writes, in their own words, what to change. The server makes a GitHub issue from it. */
export function DescribeChanges({ password, onClose, onSent, onWrongPassword }: Props) {
  const [text, setText] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'failed'>('idle')
  const fieldId = useId()

  async function send(event: FormEvent) {
    event.preventDefault()
    setStatus('sending')
    try {
      const response = await fetch('/api/edit/request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password, page: window.location.pathname, text }),
      })
      if (response.status === 403) return onWrongPassword()
      if (!response.ok) throw new Error(`The server refused the request (HTTP ${response.status}).`)
      onSent()
    } catch (error) {
      console.error('Edit mode did not send the request.', error)
      setStatus('failed')
    }
  }

  const button = 'cursor-pointer rounded-md px-4 py-2 text-lg font-semibold disabled:cursor-not-allowed disabled:opacity-50'

  return (
    <Modal title="Describe changes" onClose={onClose} panelClass="rounded-xl bg-white text-black" headingClass="font-sans">
      <form onSubmit={send} className="mt-4 font-sans text-lg">
        <label htmlFor={fieldId} className="block leading-snug">
          Write what to change, in your own words. Say where it is on the page.
        </label>
        <textarea
          id={fieldId}
          value={text}
          onChange={(event) => setText(event.target.value)}
          rows={10}
          maxLength={MAX_REQUEST_LENGTH}
          required
          className="mt-3 w-full rounded-md border border-black/40 p-3 leading-snug"
        />
        {status === 'failed' && (
          <p role="alert" className="mt-2 rounded-md bg-red-800 p-2 leading-snug text-white">
            Your request was not sent. Select “Send request” again.
          </p>
        )}
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="submit" disabled={text.trim() === '' || status === 'sending'} className={`${button} bg-black text-white`}>
            {status === 'sending' ? 'Sending…' : 'Send request'}
          </button>
          <button type="button" onClick={onClose} className={`${button} border border-black/60`}>
            Cancel
          </button>
        </div>
      </form>
    </Modal>
  )
}

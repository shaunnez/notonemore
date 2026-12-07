import { useState, type FormEvent } from 'react'
import { Modal } from '../../components/Modal'
import { links } from '../../links'
import { contactTopics, type ModalTheme } from './modalTypes'

const WEB3FORMS_URL = 'https://api.web3forms.com/submit'

type Status = 'idle' | 'sending' | 'sent' | 'failed'

type Props = { topic: string; theme: ModalTheme; onClose: () => void }

/** True if the form service says that it sent the email. */
function isSuccess(result: unknown): boolean {
  return typeof result === 'object' && result !== null && 'success' in result && result.success === true
}

/** The "Get Involved" form. Web3Forms emails each message to the organisers. */
export function ContactModal({ topic, theme, onClose }: Props) {
  const [status, setStatus] = useState<Status>('idle')
  const connected = links.web3formsKey !== ''

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    data.append('access_key', links.web3formsKey)
    data.append('subject', `Not 1 More website: ${String(data.get('topic'))}`)

    setStatus('sending')
    try {
      const response = await fetch(WEB3FORMS_URL, { method: 'POST', body: data })
      const result: unknown = await response.json()
      if (!response.ok || !isSuccess(result)) {
        throw new Error(`Web3Forms refused the message (HTTP ${response.status}): ${JSON.stringify(result)}`)
      }
      setStatus('sent')
    } catch (error) {
      console.error('The Get Involved form did not send.', error)
      setStatus('failed')
    }
  }

  if (status === 'sent') {
    return (
      <Modal title="Thank you" onClose={onClose} panelClass={theme.panel} headingClass={theme.heading}>
        <p className="mt-4 text-xl leading-snug">We have your message. A person from our team will reply to you by email.</p>
        <button type="button" onClick={onClose} className={`mt-6 cursor-pointer px-6 py-3 text-lg ${theme.button}`}>
          Close
        </button>
      </Modal>
    )
  }

  const label = 'mt-4 block text-lg font-semibold'
  const field = `mt-1 block w-full px-3 py-2 text-lg ${theme.field}`

  return (
    <Modal title="Get involved" onClose={onClose} panelClass={theme.panel} headingClass={theme.heading}>
      <p className="mt-2 text-lg leading-snug">Tell us how you want to help. We reply by email.</p>

      <form onSubmit={handleSubmit}>
        {/* Two columns on wider screens, one column on phones. */}
        <div className="grid gap-x-6 sm:grid-cols-2">
          <label className={label}>
            How do you want to help?
            <select name="topic" defaultValue={topic} className={field}>
              {contactTopics.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>
          <label className={label}>
            Your name
            <input name="name" required autoComplete="name" className={field} />
          </label>
          <label className={label}>
            Your email
            <input name="email" type="email" required autoComplete="email" className={field} />
          </label>
          <label className={label}>
            Your phone number (optional)
            <input name="phone" type="tel" autoComplete="tel" className={field} />
          </label>
        </div>
        <label className={label}>
          A little about you
          <textarea
            name="message"
            required
            rows={4}
            placeholder="Who you are, your town or city, and what you can offer."
            className={field}
          />
        </label>

        {status === 'failed' && (
          <p role="alert" className="mt-4 rounded-md bg-red-100 p-3 text-lg text-red-900">
            Your message was not sent. Check your internet connection, then select Send again.
          </p>
        )}
        {!connected && (
          <p className="mt-4 rounded-md border border-dashed border-current p-3 text-lg">
            [This form is not connected. The organisers add a Web3Forms key in src/links.ts.]
          </p>
        )}

        <button
          type="submit"
          disabled={!connected || status === 'sending'}
          className={`mt-6 cursor-pointer px-6 py-3 text-lg disabled:cursor-not-allowed disabled:opacity-60 ${theme.button}`}
        >
          {status === 'sending' ? 'Sending…' : 'Send'}
        </button>
      </form>
    </Modal>
  )
}

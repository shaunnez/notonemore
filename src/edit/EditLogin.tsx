import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { saveEditPassword } from './editPassword'

const messages: Record<number, string> = {
  403: 'The password is not correct.',
  503: 'Edit mode is not set up. Tell the developer.',
}

/** The page at /edit. The client types the edit password here, then edits text on the home page. */
export function EditLogin() {
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const [checking, setChecking] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const password = String(new FormData(event.currentTarget).get('password'))
    setChecking(true)
    setError('')
    try {
      const response = await fetch('/api/edit/check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      })
      if (!response.ok) {
        setError(messages[response.status] ?? 'Edit mode did not start. Try again in a few minutes.')
        return
      }
      saveEditPassword(password)
      navigate('/')
    } catch (cause) {
      console.error('Edit mode could not reach the server.', cause)
      setError('Edit mode did not start. Check your internet connection, then try again.')
    } finally {
      setChecking(false)
    }
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-cream px-6 font-sans text-ink">
      <form onSubmit={handleSubmit} className="w-full max-w-sm rounded-xl bg-white p-8 shadow-lg">
        <h1 className="font-serif text-3xl font-bold">Edit mode</h1>
        <p className="mt-2 text-lg leading-snug">Type the edit password. Then select text on the page to change it.</p>
        <label className="mt-5 block text-lg font-semibold">
          Edit password
          <input
            name="password"
            type="password"
            required
            autoComplete="current-password"
            className="mt-1 block w-full rounded-md border border-ink/30 px-3 py-2 text-lg"
          />
        </label>
        {error && (
          <p role="alert" className="mt-4 rounded-md bg-red-100 p-3 text-lg text-red-900">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={checking}
          className="mt-6 cursor-pointer rounded-md bg-crimson px-6 py-3 text-lg text-white hover:bg-crimson-dark disabled:opacity-60"
        >
          {checking ? 'Checking…' : 'Start editing'}
        </button>
      </form>
    </main>
  )
}

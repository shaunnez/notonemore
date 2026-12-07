import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
import { App } from './App'
import { links } from './links'

beforeAll(() => {
  // jsdom has no scrolling.
  window.scrollTo = vi.fn()
  Element.prototype.scrollIntoView = vi.fn()
  // jsdom has no dialog.showModal().
  HTMLDialogElement.prototype.showModal = function () {
    this.open = true
  }
})

const realKey = links.web3formsKey

afterEach(() => {
  cleanup()
  links.web3formsKey = realKey
  vi.unstubAllGlobals()
})

function renderAt(path: string) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
}

describe('the home page', () => {
  it('has a section on the page for every menu link', () => {
    renderAt('/')
    const menuLinks = within(screen.getByRole('navigation', { name: 'Main' })).getAllByRole('link')
    const hashes = menuLinks.map((link) => link.getAttribute('href')!).filter((href) => href.includes('#'))

    expect(hashes.length).toBeGreaterThanOrEqual(6)
    for (const href of hashes) {
      const id = href.split('#')[1]
      expect(document.getElementById(id), `menu link ${href} has no section with id "${id}"`).not.toBeNull()
    }
  })

  it('has a section on the page for every shortcut link', () => {
    renderAt('/')
    const shortcuts = within(screen.getByRole('navigation', { name: 'Shortcuts' })).getAllByRole('link')
    expect(shortcuts.length).toBeGreaterThanOrEqual(4)
    for (const link of shortcuts) {
      const id = link.getAttribute('href')!.split('#')[1]
      expect(document.getElementById(id), `shortcut has no section with id "${id}"`).not.toBeNull()
    }
  })

  it('shows the text of the client mockup', () => {
    renderAt('/')
    expect(screen.getByRole('heading', { level: 1 }).textContent).toMatch(/^We march because we love children/)
    expect(screen.getByRole('heading', { name: 'No Flags' })).toBeTruthy()
    expect(within(document.getElementById('why')!).getAllByRole('listitem')).toHaveLength(7)
    expect(within(document.getElementById('wants')!).getAllByRole('listitem')).toHaveLength(7)
    expect(within(document.getElementById('voices')!).getAllByRole('listitem')).toHaveLength(9)
  })

  it('has no donate link or button', () => {
    renderAt('/')
    expect(screen.queryByText(/donate/i)).toBeNull()
  })

  it('has a quick exit button', () => {
    renderAt('/')
    expect(screen.getByRole('button', { name: 'Quick exit' })).toBeTruthy()
  })

  it('opens the form with the topic of the card that was selected', () => {
    renderAt('/')
    fireEvent.click(screen.getByRole('button', { name: /Partner With Us/ }))
    const form = within(screen.getByRole('dialog', { name: 'Get involved' }))
    expect((form.getByLabelText('How do you want to help?') as HTMLSelectElement).value).toBe('Partner With Us')

    fireEvent.click(form.getByRole('button', { name: 'Close' }))
    expect(screen.queryByRole('dialog')).toBeNull()

    fireEvent.click(screen.getByRole('button', { name: /Find Out More/ }))
    const topic = () => within(screen.getByRole('dialog')).getByLabelText('How do you want to help?') as HTMLSelectElement
    expect(topic().value).toBe('Become a Founding Supporter')

    fireEvent.click(within(screen.getByRole('dialog')).getByRole('button', { name: 'Close' }))
    fireEvent.click(screen.getByRole('button', { name: /Become a Voice for Change/ }))
    expect(topic().value).toBe('Become a Voice for Change')
  })

  it('does not send the form while the Web3Forms key is not set', () => {
    links.web3formsKey = ''
    renderAt('/')
    fireEvent.click(screen.getByRole('button', { name: /Become an Ambassador/ }))
    const form = within(screen.getByRole('dialog'))
    expect((form.getByRole('button', { name: 'Send' }) as HTMLButtonElement).disabled).toBe(true)
    expect(form.getByText(/This form is not connected/)).toBeTruthy()
  })

  it('sends the form to Web3Forms and thanks the visitor', async () => {
    links.web3formsKey = 'test-key'
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, status: 200, json: async () => ({ success: true }) })
    vi.stubGlobal('fetch', fetchMock)
    renderAt('/')
    fireEvent.click(screen.getByRole('button', { name: /Media & Publicity/ }))
    const form = within(screen.getByRole('dialog'))
    fireEvent.change(form.getByLabelText('Your name'), { target: { value: 'Aroha' } })
    fireEvent.change(form.getByLabelText('Your email'), { target: { value: 'aroha@example.org' } })
    fireEvent.change(form.getByLabelText('A little about you'), { target: { value: 'I am a reporter.' } })
    fireEvent.click(form.getByRole('button', { name: 'Send' }))

    expect(await screen.findByRole('dialog', { name: 'Thank you' })).toBeTruthy()
    const [url, request] = fetchMock.mock.calls[0]
    expect(url).toBe('https://api.web3forms.com/submit')
    expect(Object.fromEntries(request.body as FormData)).toEqual({
      topic: 'Media & Publicity',
      name: 'Aroha',
      email: 'aroha@example.org',
      phone: '',
      message: 'I am a reporter.',
      access_key: 'test-key',
      subject: 'Not 1 More website: Media & Publicity',
    })
  })

  it('tells the visitor if the form was not sent, and keeps the text', async () => {
    links.web3formsKey = 'test-key'
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: false, status: 429, json: async () => ({ success: false }) }),
    )
    vi.spyOn(console, 'error').mockImplementation(() => {})
    renderAt('/')
    fireEvent.click(screen.getByRole('button', { name: /Become a Sponsor/ }))
    const form = within(screen.getByRole('dialog'))
    fireEvent.change(form.getByLabelText('Your name'), { target: { value: 'Aroha' } })
    fireEvent.change(form.getByLabelText('Your email'), { target: { value: 'aroha@example.org' } })
    fireEvent.change(form.getByLabelText('A little about you'), { target: { value: 'We want to sponsor.' } })
    fireEvent.click(form.getByRole('button', { name: 'Send' }))

    expect((await form.findByRole('alert')).textContent).toMatch(/was not sent/)
    expect((form.getByLabelText('Your name') as HTMLInputElement).value).toBe('Aroha')
    await waitFor(() => expect((form.getByRole('button', { name: 'Send' }) as HTMLButtonElement).disabled).toBe(false))
  })

  it('opens the share window with links back to this page', () => {
    renderAt('/')
    fireEvent.click(screen.getByRole('button', { name: /Spread the Word/ }))
    const share = within(screen.getByRole('dialog', { name: 'Spread the word' }))
    const pageUrl = encodeURIComponent(`${window.location.origin}/`)

    expect(share.getByRole('link', { name: 'Facebook' }).getAttribute('href')).toBe(
      `https://www.facebook.com/sharer/sharer.php?u=${pageUrl}`,
    )
    expect(share.getByRole('link', { name: 'WhatsApp' }).getAttribute('href')).toContain(pageUrl)
    expect(share.getByRole('link', { name: 'X' }).getAttribute('href')).toContain(`url=${pageUrl}`)
    expect(share.getByRole('link', { name: 'Email' }).getAttribute('href')).toMatch(/^mailto:\?subject=/)
    expect(share.getByText(/Join the march on 30 January 2027/)).toBeTruthy()
  })
})

it('shows "page not found" for a region that does not exist', () => {
  renderAt('/no-such-region')
  expect(screen.getByRole('heading', { name: 'Page not found' })).toBeTruthy()
})

it.each(['/design-1', '/design-2', '/design-3'])('sends the old preview link %s to the home page', (path) => {
  renderAt(path)
  expect(screen.getByRole('heading', { level: 1 }).textContent).toMatch(/^We march/)
})

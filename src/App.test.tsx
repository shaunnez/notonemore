import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
import { App } from './App'
import { links } from './links'
import { localMarches } from './regions'

// jsdom has no canvas, so the test gives the JPEG data.
vi.mock('./edit/photo', async (importOriginal) => ({
  ...(await importOriginal<typeof import('./edit/photo')>()),
  toJpeg: vi.fn().mockResolvedValue({ data: 'SlBFRw==', width: 480, height: 640, bytes: 40_960 }),
}))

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
    expect(within(document.getElementById('no-flags')!).getAllByRole('listitem')).toHaveLength(3)
    expect(screen.getByRole('heading', { name: 'No flags' })).toBeTruthy()
    expect(document.getElementById('why')).toBeNull()
    expect(within(document.getElementById('wants')!).getAllByRole('listitem')).toHaveLength(7)
    expect(within(document.getElementById('voices')!).getAllByRole('listitem')).toHaveLength(6)
  })

  it('has no donate link, only a button that says the Give a Little page is coming', () => {
    renderAt('/')
    expect(screen.queryByRole('link', { name: /donate/i })).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: 'Donate' }))
    const donate = within(screen.getByRole('dialog', { name: 'Donate' }))
    expect(donate.getByText('The Give a Little page for our brave little girl is coming soon.')).toBeTruthy()
    expect(donate.queryByRole('link')).toBeNull()
  })

  it('opens the form with the topic of a tile under "Different voices"', () => {
    renderAt('/')
    fireEvent.click(within(document.getElementById('voices')!).getByRole('button', { name: 'Volunteer' }))
    const topic = within(screen.getByRole('dialog', { name: 'Get involved' })).getByLabelText('How do you want to help?')
    expect((topic as HTMLSelectElement).value).toBe('Volunteer')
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
    fireEvent.click(within(document.getElementById('get-involved')!).getByRole('button', { name: /Become a Sponsor/ }))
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
    fireEvent.click(within(document.getElementById('get-involved')!).getByRole('button', { name: /Spread the Word/ }))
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

describe('edit mode', () => {
  afterEach(() => localStorage.clear())

  it('is off for a visitor who did not enter the edit password', () => {
    renderAt('/')
    expect(screen.queryByRole('region', { name: 'Edit mode' })).toBeNull()
    fireEvent.click(screen.getByRole('heading', { level: 1 }))
    expect(screen.getByRole('heading', { level: 1 }).hasAttribute('contenteditable')).toBe(false)
  })

  it('starts after the server accepts the password', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, status: 200 })
    vi.stubGlobal('fetch', fetchMock)
    renderAt('/edit')
    fireEvent.change(screen.getByLabelText('Edit password'), { target: { value: 'kiwi' } })
    fireEvent.click(screen.getByRole('button', { name: 'Start editing' }))

    expect(await screen.findByRole('region', { name: 'Edit mode' })).toBeTruthy()
    expect(fetchMock.mock.calls[0][0]).toBe('/api/edit/check')
    expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toEqual({ password: 'kiwi' })
  })

  it('does not start if the password is not correct', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 403 }))
    renderAt('/edit')
    fireEvent.change(screen.getByLabelText('Edit password'), { target: { value: 'wrong' } })
    fireEvent.click(screen.getByRole('button', { name: 'Start editing' }))

    expect((await screen.findByRole('alert')).textContent).toBe('The password is not correct.')
    expect(localStorage.getItem('editPassword')).toBeNull()
  })

  it('sends the text that the client changed', async () => {
    localStorage.setItem('editPassword', 'kiwi')
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, status: 200 })
    vi.stubGlobal('fetch', fetchMock)
    renderAt('/')
    const bar = within(screen.getByRole('region', { name: 'Edit mode' }))
    expect((bar.getByRole('button', { name: 'Send changes (0)' }) as HTMLButtonElement).disabled).toBe(true)

    const pillar = screen.getByText(/^We come together as survivors/)
    fireEvent.click(pillar)
    expect(pillar.getAttribute('contenteditable')).toBe('plaintext-only')
    pillar.textContent = 'We come together.'
    fireEvent.focusOut(pillar)

    fireEvent.click(await bar.findByRole('button', { name: 'Send changes (1)' }))
    expect((await bar.findByRole('status')).textContent).toMatch(/^Sent\./)
    expect(fetchMock.mock.calls[0][0]).toBe('/api/edit/changes')
    expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toEqual({
      password: 'kiwi',
      page: '/',
      changes: [
        {
          before: 'We come together as survivors and members of our communities, united to stand together and demand change.',
          after: 'We come together.',
        },
      ],
    })
  })

  it('sends a change that the client describes in words', async () => {
    localStorage.setItem('editPassword', 'kiwi')
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, status: 200 })
    vi.stubGlobal('fetch', fetchMock)
    renderAt('/')
    const bar = within(screen.getByRole('region', { name: 'Edit mode' }))

    fireEvent.click(bar.getByRole('button', { name: 'Describe changes' }))
    const send = bar.getByRole('button', { name: 'Send request', hidden: true }) as HTMLButtonElement
    expect(send.disabled).toBe(true)
    fireEvent.change(bar.getByLabelText(/Write what to change/), { target: { value: 'Make the hero photo brighter.' } })
    fireEvent.click(send)

    expect((await bar.findByRole('status')).textContent).toMatch(/^Sent\./)
    expect(bar.queryByLabelText(/Write what to change/)).toBeNull()
    expect(fetchMock.mock.calls[0][0]).toBe('/api/edit/request')
    expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toEqual({
      password: 'kiwi',
      page: '/',
      text: 'Make the hero photo brighter.',
    })
  })

  it('sends the photo that the client chose in place of a site photo', async () => {
    localStorage.setItem('editPassword', 'kiwi')
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, status: 200 })
    vi.stubGlobal('fetch', fetchMock)
    renderAt('/')
    const bar = within(screen.getByRole('region', { name: 'Edit mode' }))
    const photo = document.querySelector('img[src="/images/pohutukawa.jpg"]') as HTMLImageElement

    fireEvent.mouseOver(photo)
    expect(bar.getByText(/Best size for this photo: 1600 x 1067 pixels or larger/)).toBeTruthy()

    fireEvent.click(photo)
    fireEvent.change(bar.getByLabelText('New photo'), {
      target: { files: [new File(['photo'], 'flowers.png', { type: 'image/png' })] },
    })
    expect(await bar.findByText(/The new photo is 480 x 640 pixels and 40 KB\./)).toBeTruthy()
    fireEvent.click(await bar.findByRole('button', { name: 'Send changes (1)' }))

    expect((await bar.findByRole('status')).textContent).toMatch(/^Sent\./)
    expect(photo.src).toBe('data:image/jpeg;base64,SlBFRw==')
    expect(fetchMock).toHaveBeenCalledTimes(1)
    expect(fetchMock.mock.calls[0][0]).toBe('/api/edit/photo')
    expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toEqual({
      password: 'kiwi',
      path: '/images/pohutukawa.jpg',
      data: 'SlBFRw==',
    })
    expect(bar.getByRole('button', { name: 'Send changes (0)' })).toBeTruthy()
  })

  it('does not follow a link while editing, and follows it while editing is paused', () => {
    localStorage.setItem('editPassword', 'kiwi')
    renderAt('/')
    fireEvent.click(screen.getByRole('button', { name: /Partner With Us/ }))
    expect(screen.queryByRole('dialog')).toBeNull()

    fireEvent.click(screen.getByRole('button', { name: 'Pause editing' }))
    fireEvent.click(screen.getByRole('button', { name: /Partner With Us/ }))
    expect(screen.getByRole('dialog', { name: 'Get involved' })).toBeTruthy()
  })
})

describe('petitions, helplines and get involved', () => {
  it('lists the petitions and links to them from the shortcut bar', () => {
    renderAt('/')
    const links = within(document.getElementById('petitions')!).getAllByRole('link', { name: /Read and sign/ })
    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      'https://petitions.parliament.nz/22060c9f-d5a1-4999-fe76-08df25138f3f?lang=en',
      'https://petitions.parliament.nz/d245fb8b-cbc1-491d-cceb-08df087aadbc',
    ])
    expect(screen.queryByRole('link', { name: /Sign the Petitions/ })).toBeNull()
    const shortcuts = within(screen.getByRole('navigation', { name: 'Shortcuts' }))
    expect(shortcuts.getByRole('link', { name: /Petitions/ }).getAttribute('href')).toBe('/#petitions')
  })

  it('does not mention Oranga Tamariki or fundraising', () => {
    renderAt('/')
    expect(screen.queryByText(/Oranga Tamariki/i)).toBeNull()
    expect(screen.queryByText(/raise funds/i)).toBeNull()
  })

  it('lists the new helplines', () => {
    renderAt('/')
    const help = within(document.getElementById('get-help')!)
    for (const name of ['Tika', 'Tautoko Mai', 'Child Matters', 'Victim Support']) {
      expect(help.getByRole('heading', { name })).toBeTruthy()
    }
    expect(help.getByRole('link', { name: /0800 842 846/ }).getAttribute('href')).toBe('tel:0800842846')
    expect(help.getByRole('link', { name: /0800 439 276/ }).getAttribute('href')).toBe('tel:0800439276')
  })
})

describe('local marches', () => {
  const realMarches = [...localMarches]
  afterEach(() => localMarches.splice(0, localMarches.length, ...realMarches))

  it('links each city to its Facebook event', () => {
    renderAt('/')
    const chips = within(document.getElementById('local-marches')!).getAllByRole('link', { name: /^(?!Follow)/ })
    const events = chips.filter((link) => /^https:\/\/(www\.)?facebook\.com\//.test(link.getAttribute('href') ?? ''))
    expect(events).toHaveLength(localMarches.filter((march) => march.eventUrl).length)
    expect(within(document.getElementById('local-marches')!).getByRole('link', { name: 'Hamilton' }).getAttribute('href')).toBe(
      'https://www.facebook.com/share/1ECNmiRThs/',
    )
  })

  it('tells the visitor that the marches are coming while the list is empty', () => {
    localMarches.splice(0)
    renderAt('/')
    expect(within(document.getElementById('local-marches')!).getByText(/We add each local march here/)).toBeTruthy()
  })
})

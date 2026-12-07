import { cleanup, render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
import { App } from './App'

beforeAll(() => {
  // jsdom has no scrolling.
  window.scrollTo = vi.fn()
  Element.prototype.scrollIntoView = vi.fn()
})

afterEach(cleanup)

function renderAt(path: string) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
}

const designs = ['/design-1', '/design-2', '/design-3']

describe.each(designs)('%s', (base) => {
  it('has a section on the page for every menu link', () => {
    renderAt(base)
    const menuLinks = within(screen.getByRole('navigation', { name: 'Main' })).getAllByRole('link')
    const hashes = menuLinks.map((link) => link.getAttribute('href')!).filter((href) => href.includes('#'))

    expect(hashes.length).toBeGreaterThanOrEqual(5)
    for (const href of hashes) {
      const id = href.split('#')[1]
      expect(document.getElementById(id), `menu link ${href} has no section with id "${id}"`).not.toBeNull()
    }
  })

  it('has a menu link to its own donate page', () => {
    renderAt(base)
    const menu = within(screen.getByRole('navigation', { name: 'Main' }))
    expect(menu.getByRole('link', { name: /donate/i }).getAttribute('href')).toBe(`${base}/donate`)
  })

  it('shows the donate page with both payment options', () => {
    renderAt(`${base}/donate`)
    expect(screen.getByRole('heading', { level: 2, name: 'Donate' })).toBeTruthy()
    expect(screen.getByText('Donate with Stripe')).toBeTruthy()
    expect(screen.getAllByText('Donate with Volley').length).toBeGreaterThan(0)
  })

  it('shows "page not found" for a region that does not exist', () => {
    renderAt(`${base}/no-such-region`)
    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeTruthy()
  })
})

it('lists the three designs on the first page', () => {
  renderAt('/')
  for (const base of designs) {
    expect(screen.getByRole('link', { name: `Open design ${base.at(-1)}` }).getAttribute('href')).toBe(base)
  }
})

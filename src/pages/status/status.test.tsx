import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import App from '../../App'
import { DEMO_PAGES } from '../../layout/nav'

function open(path: string) {
  window.history.pushState({}, '', path)
  render(<App />)
}

describe('status pages', () => {
  beforeEach(() => localStorage.clear())

  it('shows the 404 page with a way back', async () => {
    open('/404')
    expect(await screen.findByRole('heading', { name: 'Page not found' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Back to overview' })).toHaveAttribute('href', '/')
  })

  it('shows the 500 page with a reload button', async () => {
    open('/500')
    expect(await screen.findByRole('heading', { name: 'Something went wrong' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Reload page' })).toBeInTheDocument()
  })

  it('shows the maintenance page with a countdown', async () => {
    open('/maintenance')
    expect(await screen.findByRole('heading', { name: 'We’ll be right back' })).toBeInTheDocument()
    expect(screen.getByRole('timer')).toHaveAccessibleName(/1 day|0 days, 1 hour/)
  })

  it('still shows the shop frame for an unknown address', async () => {
    open('/nope')
    expect(await screen.findByRole('heading', { name: 'Page not found' })).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument()
  })
})

describe('auth & status pages hub', () => {
  beforeEach(() => localStorage.clear())

  it('lists every page and each link leads to its page', async () => {
    open('/pages')
    expect(await screen.findByRole('heading', { name: 'Auth & status pages' })).toBeInTheDocument()
    const main = screen.getByRole('main')
    const links = within(main).getAllByRole('link')
    expect(links).toHaveLength(DEMO_PAGES.length)
    DEMO_PAGES.forEach(({ path }, index) => expect(links[index]).toHaveAttribute('href', path))
  })

  it('is in the sidebar and opens a page from the list', async () => {
    open('/')
    await userEvent.click(await screen.findByRole('link', { name: 'Auth & status pages' }))
    await userEvent.click(await screen.findByRole('link', { name: /^Sign in/ }))
    expect(await screen.findByRole('heading', { name: 'Sign in' })).toBeInTheDocument()
  })
})

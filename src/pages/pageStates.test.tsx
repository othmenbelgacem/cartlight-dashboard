import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import App from '../App'

type PageCase = {
  path: string
  heading: string
  /** Something that only shows when the page is ready. */
  content: () => HTMLElement
  errorTitle: string
  /** The title of the empty state, for pages that have one. */
  emptyTitle?: string
}

const PAGES: PageCase[] = [
  {
    path: '/',
    heading: 'Overview',
    content: () => screen.getByRole('heading', { name: 'Season command center' }),
    errorTitle: 'We could not load the overview',
    emptyTitle: 'No sales yet',
  },
  {
    path: '/orders',
    heading: 'Orders',
    content: () => screen.getByRole('table'),
    errorTitle: 'We could not load the orders',
    emptyTitle: 'No orders yet',
  },
  {
    path: '/products',
    heading: 'Products',
    content: () => screen.getByText('Olive wood cutting board'),
    errorTitle: 'We could not load the products',
    emptyTitle: 'No products yet',
  },
  {
    path: '/customers',
    heading: 'Customers',
    content: () => screen.getByRole('table', { name: 'Customers' }),
    errorTitle: 'We could not load the customers',
    emptyTitle: 'No customers yet',
  },
  {
    path: '/analytics',
    heading: 'Analytics',
    content: () => screen.getByRole('heading', { name: 'Key numbers' }),
    errorTitle: 'We could not load the numbers',
    emptyTitle: 'No visits yet',
  },
  {
    path: '/customers/c-02',
    heading: 'Sami Gharbi',
    content: () => screen.getByRole('heading', { name: 'Key numbers' }),
    errorTitle: 'We could not load this customer',
  },
  {
    path: '/settings',
    heading: 'Settings',
    content: () => screen.getByRole('tab', { name: 'Profile' }),
    errorTitle: 'We could not load your settings',
  },
]

function open(path: string, state?: string) {
  window.history.pushState({}, '', state ? `${path}?state=${state}` : path)
  render(<App />)
}

describe.each(PAGES)('$path page states', (page) => {
  beforeEach(() => localStorage.clear())

  it('shows the content by default', async () => {
    open(page.path)
    await screen.findByRole('heading', { level: 1, name: page.heading })
    expect(page.content()).toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it('shows a loading placeholder under the title, not the content', async () => {
    open(page.path, 'loading')
    expect(await screen.findByRole('heading', { level: 1, name: page.heading })).toBeInTheDocument()
    expect(await screen.findByRole('status', { name: 'Loading' })).toHaveAttribute(
      'aria-busy',
      'true',
    )
    expect(() => page.content()).toThrow()
  })

  it('shows an error that you can retry, and the content comes back', async () => {
    open(page.path, 'error')
    expect(await screen.findByRole('alert')).toHaveTextContent(page.errorTitle)
    expect(screen.getByRole('heading', { level: 1, name: page.heading })).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Try again' }))
    await screen.findByRole('heading', { level: 1, name: page.heading })
    expect(page.content()).toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    expect(new URLSearchParams(window.location.search).has('state')).toBe(false)
  })

  if (page.emptyTitle) {
    it('shows a first-use message when there is nothing yet', async () => {
      open(page.path, 'empty')
      expect(
        await screen.findByRole('heading', { level: 2, name: page.emptyTitle }),
      ).toBeInTheDocument()
      expect(() => page.content()).toThrow()
    })
  } else {
    it('shows the content for the empty preview, because there is nothing to be empty', async () => {
      open(page.path, 'empty')
      await screen.findByRole('heading', { level: 1, name: page.heading })
      expect(page.content()).toBeInTheDocument()
    })
  }
})

describe('state preview address', () => {
  beforeEach(() => localStorage.clear())

  it('ignores a value it does not know', async () => {
    open('/orders', 'banana')
    await screen.findByRole('heading', { level: 1, name: 'Orders' })
    expect(screen.getByRole('table')).toBeInTheDocument()
  })

  it('keeps the settings tab when you retry', async () => {
    window.history.pushState({}, '', '/settings?tab=team&state=error')
    render(<App />)
    await userEvent.click(await screen.findByRole('button', { name: 'Try again' }))
    expect(await screen.findByRole('tab', { name: 'Team and roles' })).toHaveAttribute(
      'aria-selected',
      'true',
    )
  })

  it('offers a way to add the first product from the empty state', async () => {
    open('/products', 'empty')
    const message = (await screen.findByRole('heading', { name: 'No products yet' })).parentElement
    await userEvent.click(
      within(message as HTMLElement).getByRole('button', { name: 'Add product' }),
    )
    expect(await screen.findByRole('dialog')).toBeInTheDocument()
  })
})

import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import App from '../../App'

function open(path = '/settings?tab=appearance') {
  window.history.pushState({}, '', path)
  render(<App />)
}

const root = document.documentElement

beforeEach(() => {
  localStorage.clear()
  delete root.dataset.accent
  delete root.dataset.density
  root.dir = 'ltr'
})

describe('appearance tab', () => {
  it('changes the theme, and the top bar shows the same choice', async () => {
    open()
    await userEvent.click(await screen.findByRole('radio', { name: /^Dark/ }))
    expect(root.dataset.theme).toBe('dark')
    expect(screen.getByRole('button', { name: 'Dark' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('radio', { name: /^Dark/ })).toBeChecked()
  })

  it('follows a change made in the top bar', async () => {
    open()
    await userEvent.click(await screen.findByRole('button', { name: 'Holiday' }))
    expect(await screen.findByRole('radio', { name: /^Holiday/ })).toBeChecked()
  })

  it('changes and remembers the accent colour', async () => {
    open()
    await userEvent.click(await screen.findByRole('radio', { name: 'Coral' }))
    expect(root.dataset.accent).toBe('coral')
    expect(localStorage.getItem('cartlight.accent')).toBe('coral')
  })

  it('offers every accent colour as a radio button in one group', async () => {
    open()
    const group = await screen.findByRole('group', { name: 'Accent colour' })
    expect(
      within(group)
        .getAllByRole('radio')
        .map((radio) => radio.getAttribute('value')),
    ).toEqual(['marigold', 'coral', 'sky', 'violet', 'rose'])
  })

  it('changes the table density and the direction', async () => {
    open()
    await userEvent.click(await screen.findByRole('radio', { name: /^Compact/ }))
    expect(root.dataset.density).toBe('compact')
    await userEvent.click(screen.getByRole('radio', { name: /^Right to left/ }))
    expect(root.dir).toBe('rtl')
    expect(localStorage.getItem('cartlight.dir')).toBe('rtl')
  })

  it('lets snow be switched on only in the holiday theme', async () => {
    open()
    const snow = await screen.findByRole('switch', { name: 'Falling snow' })
    expect(snow).toBeDisabled()
    expect(screen.getByText('Snow falls in the holiday theme only.')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('radio', { name: /^Holiday/ }))
    expect(snow).toBeEnabled()
    await userEvent.click(snow)
    expect(localStorage.getItem('cartlight.snow')).toBe('on')
  })

  it('goes back to the starting look with Reset', async () => {
    open()
    await userEvent.click(await screen.findByRole('radio', { name: 'Violet' }))
    await userEvent.click(screen.getByRole('radio', { name: /^Compact/ }))
    await userEvent.click(screen.getByRole('radio', { name: /^Right to left/ }))
    await userEvent.click(screen.getByRole('button', { name: 'Reset appearance' }))
    expect(await screen.findByText('Appearance reset')).toBeInTheDocument()
    expect(root.dataset.accent).toBe('marigold')
    expect(root.dataset.density).toBe('comfortable')
    expect(root.dir).toBe('ltr')
    expect(screen.getByRole('radio', { name: 'Marigold' })).toBeChecked()
  })

  it('starts with the choices saved on an earlier visit', async () => {
    localStorage.setItem('cartlight.accent', 'sky')
    localStorage.setItem('cartlight.density', 'compact')
    open()
    expect(await screen.findByRole('radio', { name: 'Sky' })).toBeChecked()
    expect(screen.getByRole('radio', { name: /^Compact/ })).toBeChecked()
    expect(root.dataset.accent).toBe('sky')
  })

  it('ignores a saved accent that does not exist', async () => {
    localStorage.setItem('cartlight.accent', 'neon')
    open()
    expect(await screen.findByRole('radio', { name: 'Marigold' })).toBeChecked()
  })
})

describe('the phone menu', () => {
  it('holds the appearance switches and a link to the full options', async () => {
    open('/')
    await userEvent.click(await screen.findByRole('button', { name: 'Open menu' }))
    const aside = document.getElementById('sidebar') as HTMLElement
    expect(within(aside).getByRole('group', { name: 'Theme' })).toBeInTheDocument()
    expect(within(aside).getByRole('button', { name: 'Right-to-left' })).toBeInTheDocument()
    await userEvent.click(within(aside).getByRole('link', { name: 'More appearance options' }))
    expect(await screen.findByRole('tab', { name: 'Appearance' })).toHaveAttribute(
      'aria-selected',
      'true',
    )
  })

  it('keeps the switches out of the page while the menu is closed', async () => {
    open('/')
    await screen.findByRole('button', { name: 'Open menu' })
    const aside = document.getElementById('sidebar') as HTMLElement
    expect(within(aside).queryByRole('group', { name: 'Theme' })).not.toBeInTheDocument()
  })
})

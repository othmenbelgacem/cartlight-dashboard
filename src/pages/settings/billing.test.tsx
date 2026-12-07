import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import App from '../../App'

function open(path = '/settings?tab=billing') {
  window.history.pushState({}, '', path)
  render(<App />)
}

async function removeMember(name: string) {
  await userEvent.click(await screen.findByRole('button', { name: `Actions for ${name}` }))
  await userEvent.click(screen.getByRole('menuitem', { name: 'Remove from team' }))
  const dialog = await screen.findByRole('dialog', { name: `Remove ${name}?` })
  await userEvent.click(within(dialog).getByRole('button', { name: 'Remove' }))
}

describe('billing tab', () => {
  beforeEach(() => localStorage.clear())

  it('shows the current plan and what is used', async () => {
    open()
    const growth = (await screen.findByRole('heading', { name: 'Growth' })).closest(
      'li',
    ) as HTMLElement
    expect(within(growth).getByText('Current plan')).toBeInTheDocument()
    expect(within(growth).queryByRole('button')).not.toBeInTheDocument()
    expect(screen.getByRole('meter', { name: 'Products' })).toHaveAttribute('aria-valuenow', '12')
    expect(screen.getByRole('meter', { name: 'Team members' })).toHaveAttribute(
      'aria-valuenow',
      '5',
    )
    expect(screen.getByRole('meter', { name: 'Team members' })).toHaveAttribute(
      'aria-valuetext',
      '5 of 10',
    )
  })

  it('moves to another plan and says nothing was charged', async () => {
    open()
    await userEvent.click(await screen.findByRole('button', { name: 'Switch to Scale' }))
    expect(await screen.findByText('You are now on the Scale plan')).toBeInTheDocument()
    expect(screen.getByText('This is a demo, so nothing was charged.')).toBeInTheDocument()
    const scale = screen.getByRole('heading', { name: 'Scale' }).closest('li') as HTMLElement
    expect(within(scale).getByText('Current plan')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Switch to Growth' })).toBeEnabled()
    expect(screen.getByRole('meter', { name: 'Team members' })).toHaveAttribute(
      'aria-valuetext',
      '5 of 50',
    )
  })

  it('refuses a smaller plan while the team is too big, and says why', async () => {
    open()
    const starter = await screen.findByRole('button', { name: 'Switch to Starter' })
    expect(starter).toBeDisabled()
    expect(starter).toHaveAccessibleDescription('You have 5 team members and Starter allows 3.')
  })

  it('allows the smaller plan once enough people have been removed', async () => {
    open('/settings?tab=team')
    await removeMember('Yasmine Hamdi')
    await removeMember('Mehdi Ayari')
    await userEvent.click(screen.getByRole('tab', { name: 'Billing' }))
    expect(await screen.findByRole('button', { name: 'Switch to Starter' })).toBeEnabled()
  })

  it('lists the invoices and explains that downloads are a demo', async () => {
    open()
    const table = await screen.findByRole('table', { name: 'Invoices' })
    expect(within(table).getAllByRole('row')).toHaveLength(7)
    await userEvent.click(screen.getByRole('button', { name: 'Download invoice INV-2026-011' }))
    expect(await screen.findByText('This is a demo invoice')).toBeInTheDocument()
  })
})

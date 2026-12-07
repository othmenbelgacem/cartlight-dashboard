import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import App from '../App'
import { PERMISSIONS, ROLES } from '../data/team'

function open(path = '/settings') {
  window.history.pushState({}, '', path)
  render(<App />)
}

async function openTab(name: string) {
  await userEvent.click(await screen.findByRole('tab', { name }))
}

function panelStatus() {
  return within(screen.getByRole('tabpanel')).getByRole('status')
}

describe('settings page', () => {
  beforeEach(() => localStorage.clear())

  it('has six tabs and opens the one named in the address', async () => {
    open('/settings?tab=team')
    expect(await screen.findByRole('heading', { name: 'Settings' })).toBeInTheDocument()
    expect(screen.getAllByRole('tab').map((tab) => tab.textContent)).toEqual([
      'Profile',
      'Store',
      'Notifications',
      'Team and roles',
      'Billing',
      'Appearance',
    ])
    expect(screen.getByRole('tab', { name: 'Team and roles' })).toHaveAttribute(
      'aria-selected',
      'true',
    )
  })

  it('is reached from the sidebar and starts on the profile', async () => {
    open('/')
    await userEvent.click(await screen.findByRole('link', { name: 'Settings' }))
    expect(await screen.findByRole('heading', { name: 'Your profile' })).toBeInTheDocument()
  })
})

describe('profile tab', () => {
  beforeEach(() => localStorage.clear())

  it('cannot be saved until something changes', async () => {
    open()
    expect(await screen.findByRole('button', { name: 'Save changes' })).toBeDisabled()
    expect(panelStatus()).toHaveTextContent('All changes saved.')
    await userEvent.type(screen.getByLabelText('Full name'), 'x')
    expect(screen.getByRole('button', { name: 'Save changes' })).toBeEnabled()
    expect(panelStatus()).toHaveTextContent('You have unsaved changes.')
  })

  it('explains a mistake, moves the focus, then saves once it is fixed', async () => {
    open()
    const name = await screen.findByLabelText('Full name')
    await userEvent.clear(name)
    await userEvent.click(screen.getByRole('button', { name: 'Save changes' }))
    expect(screen.getByText('Enter your name.')).toBeInTheDocument()
    expect(name).toHaveFocus()
    await userEvent.type(name, '  Sami Gharbi  ')
    await userEvent.click(screen.getByRole('button', { name: 'Save changes' }))
    expect(await screen.findByText('Profile saved')).toBeInTheDocument()
    expect(name).toHaveValue('Sami Gharbi')
    expect(panelStatus()).toHaveTextContent('All changes saved.')
  })

  it('keeps the saved name when you switch tabs and come back', async () => {
    open()
    const name = await screen.findByLabelText('Full name')
    await userEvent.type(name, ' Jr')
    await userEvent.click(screen.getByRole('button', { name: 'Save changes' }))
    await openTab('Store')
    await openTab('Profile')
    expect(await screen.findByLabelText('Full name')).toHaveValue('Othmen Belgacem Jr')
  })

  it('throws away unsaved typing with Reset', async () => {
    open()
    const name = await screen.findByLabelText('Full name')
    await userEvent.type(name, 'zzz')
    await userEvent.click(screen.getByRole('button', { name: 'Reset' }))
    expect(name).toHaveValue('Othmen Belgacem')
  })

  it('checks the phone number and counts the bio', async () => {
    open()
    const phone = await screen.findByLabelText('Phone (optional)')
    await userEvent.clear(phone)
    await userEvent.type(phone, 'call me')
    await userEvent.click(screen.getByRole('button', { name: 'Save changes' }))
    expect(screen.getByText('Enter a phone number like +216 71 000 000.')).toBeInTheDocument()
    expect(screen.getByLabelText('About you (optional)')).toHaveAccessibleDescription(
      /\d+ of 160 characters/,
    )
  })
})

describe('store tab', () => {
  beforeEach(() => localStorage.clear())

  it('asks for the store name and saves a new time zone', async () => {
    open()
    await openTab('Store')
    const name = await screen.findByLabelText('Store name')
    await userEvent.clear(name)
    await userEvent.click(screen.getByRole('button', { name: 'Save changes' }))
    expect(screen.getByText('Enter the store name.')).toBeInTheDocument()
    expect(name).toHaveFocus()
    await userEvent.type(name, 'Lantern & Co')
    await userEvent.selectOptions(screen.getByLabelText('Time zone'), 'Europe/Paris')
    await userEvent.click(screen.getByRole('button', { name: 'Save changes' }))
    expect(await screen.findByText('Store details saved')).toBeInTheDocument()
  })
})

describe('notifications tab', () => {
  beforeEach(() => localStorage.clear())

  it('changes one choice and saves it', async () => {
    open()
    await openTab('Notifications')
    const box = await screen.findByRole('checkbox', { name: 'New customer, email' })
    expect(box).not.toBeChecked()
    await userEvent.click(box)
    await userEvent.click(screen.getByRole('button', { name: 'Save changes' }))
    expect(await screen.findByText('Notification choices saved')).toBeInTheDocument()
    await openTab('Profile')
    await openTab('Notifications')
    expect(await screen.findByRole('checkbox', { name: 'New customer, email' })).toBeChecked()
  })

  it('switches every choice off while paused', async () => {
    open()
    await openTab('Notifications')
    await userEvent.click(await screen.findByRole('switch', { name: 'Pause all notifications' }))
    expect(screen.getByRole('checkbox', { name: 'New order, email' })).toBeDisabled()
    expect(screen.getByLabelText('Send the weekly report on')).toBeDisabled()
  })
})

describe('team tab', () => {
  beforeEach(() => localStorage.clear())

  async function openTeam() {
    open()
    await openTab('Team and roles')
    return await screen.findByRole('table', { name: 'Team members' })
  }

  it('lists the team and gives the owner no menu', async () => {
    const table = await openTeam()
    expect(within(table).getAllByRole('row')).toHaveLength(6)
    expect(
      screen.queryByRole('button', { name: 'Actions for Othmen Belgacem' }),
    ).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Actions for Karim Zouari' })).toBeInTheDocument()
  })

  it('changes a role from the row menu', async () => {
    const table = await openTeam()
    await userEvent.click(screen.getByRole('button', { name: 'Actions for Karim Zouari' }))
    expect(screen.queryByRole('menuitem', { name: 'Make Editor' })).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole('menuitem', { name: 'Make Admin' }))
    expect(await screen.findByText('Karim Zouari is now Admin')).toBeInTheDocument()
    const row = within(table).getByRole('row', { name: /Karim Zouari/ })
    expect(within(row).getByText('Admin')).toBeInTheDocument()
  })

  it('asks before removing someone', async () => {
    const table = await openTeam()
    await userEvent.click(screen.getByRole('button', { name: 'Actions for Yasmine Hamdi' }))
    await userEvent.click(screen.getByRole('menuitem', { name: 'Remove from team' }))
    const dialog = await screen.findByRole('dialog', { name: 'Remove Yasmine Hamdi?' })
    await userEvent.click(within(dialog).getByRole('button', { name: 'Keep' }))
    expect(within(table).getByText('Yasmine Hamdi')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Actions for Yasmine Hamdi' }))
    await userEvent.click(screen.getByRole('menuitem', { name: 'Remove from team' }))
    await userEvent.click(
      within(await screen.findByRole('dialog', { name: 'Remove Yasmine Hamdi?' })).getByRole(
        'button',
        { name: 'Remove' },
      ),
    )
    expect(await screen.findByText('Yasmine Hamdi was removed')).toBeInTheDocument()
    expect(within(table).queryByText('Yasmine Hamdi')).not.toBeInTheDocument()
  })

  it('invites someone, and refuses a mistake or a duplicate', async () => {
    const table = await openTeam()
    await userEvent.click(screen.getByRole('button', { name: 'Invite member' }))
    const dialog = await screen.findByRole('dialog', { name: 'Invite a team member' })
    const send = within(dialog).getByRole('button', { name: 'Send invitation' })

    await userEvent.click(send)
    expect(
      within(dialog).getByText('Enter the email address of the person to invite.'),
    ).toBeInTheDocument()
    expect(within(dialog).getByLabelText('Email')).toHaveFocus()

    await userEvent.type(within(dialog).getByLabelText('Email'), 'SALMA@example.com')
    await userEvent.click(send)
    expect(within(dialog).getByText('This person is already on the team.')).toBeInTheDocument()

    await userEvent.clear(within(dialog).getByLabelText('Email'))
    await userEvent.type(within(dialog).getByLabelText('Email'), 'sara.mejri@example.com')
    await userEvent.selectOptions(within(dialog).getByLabelText('Role'), 'Viewer')
    await userEvent.click(send)

    expect(await screen.findByText('Invitation sent to sara.mejri@example.com')).toBeInTheDocument()
    const row = within(table).getByRole('row', { name: /Sara Mejri/ })
    expect(within(row).getByText('Invited')).toBeInTheDocument()
    expect(within(row).getByText('Viewer')).toBeInTheDocument()
    expect(within(row).getByText('Not yet')).toBeInTheDocument()
  })

  it('shows what every role can do', async () => {
    await openTeam()
    const table = screen.getByRole('table', { name: 'What each role can do' })
    expect(within(table).getAllByRole('row')).toHaveLength(PERMISSIONS.length + 1)
    const billing = within(table).getByRole('row', { name: /Billing and deleting the store/ })
    const answers = within(billing)
      .getAllByRole('cell')
      .map((cell) => cell.textContent)
    expect(answers).toEqual(ROLES.map((role) => (role === 'Owner' ? 'Yes' : 'No')))
  })
})

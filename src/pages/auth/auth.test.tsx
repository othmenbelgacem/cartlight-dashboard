import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from '../../App'
import { signIn } from '../../auth/authClient'

// Every call still works as in the demo. One test makes sign-in fail to see the message.
vi.mock('../../auth/authClient', async (importOriginal) => {
  const real = await importOriginal<typeof import('../../auth/authClient')>()
  return { ...real, signIn: vi.fn(real.signIn) }
})

function open(path: string) {
  window.history.pushState({}, '', path)
  render(<App />)
}

describe('sign in', () => {
  beforeEach(() => localStorage.clear())

  it('names every empty field and moves the focus to the first one', async () => {
    open('/sign-in')
    await userEvent.click(await screen.findByRole('button', { name: 'Sign in' }))
    expect(screen.getByText('Enter your email address.')).toBeInTheDocument()
    expect(screen.getByText('Enter your password.')).toBeInTheDocument()
    expect(screen.getByLabelText('Email')).toHaveFocus()
    expect(screen.getByLabelText('Email')).toHaveAttribute('aria-invalid', 'true')
  })

  it('shows and hides the password', async () => {
    open('/sign-in')
    const password = await screen.findByLabelText('Password')
    expect(password).toHaveAttribute('type', 'password')
    await userEvent.click(screen.getByLabelText('Show password'))
    expect(password).toHaveAttribute('type', 'text')
  })

  it('opens the overview after a valid sign-in', async () => {
    open('/sign-in')
    await userEvent.type(await screen.findByLabelText('Email'), 'othmen@example.com')
    await userEvent.type(screen.getByLabelText('Password'), 'secret')
    await userEvent.click(screen.getByRole('button', { name: 'Sign in' }))
    expect(await screen.findByRole('heading', { name: 'Overview' })).toBeInTheDocument()
  })

  it('shows the message from the server when sign-in is refused', async () => {
    vi.mocked(signIn).mockResolvedValueOnce({ ok: false, message: 'Wrong email or password.' })
    open('/sign-in')
    await userEvent.type(await screen.findByLabelText('Email'), 'othmen@example.com')
    await userEvent.type(screen.getByLabelText('Password'), 'secret')
    await userEvent.click(screen.getByRole('button', { name: 'Sign in' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('Wrong email or password.')
    expect(screen.getByRole('heading', { name: 'Sign in' })).toBeInTheDocument()
  })

  it('links to the other account pages', async () => {
    open('/sign-in')
    expect(await screen.findByRole('link', { name: 'Forgot password?' })).toHaveAttribute(
      'href',
      '/forgot-password',
    )
    expect(screen.getByRole('link', { name: 'Create an account' })).toHaveAttribute(
      'href',
      '/sign-up',
    )
  })
})

describe('sign up', () => {
  beforeEach(() => localStorage.clear())

  it('explains a password mismatch and a missing agreement', async () => {
    open('/sign-up')
    await userEvent.type(await screen.findByLabelText('Full name'), 'Othmen')
    await userEvent.type(screen.getByLabelText('Email'), 'othmen@example.com')
    await userEvent.type(screen.getByLabelText('Password'), 'lantern2026')
    await userEvent.type(screen.getByLabelText('Confirm password'), 'lantern2027')
    await userEvent.click(screen.getByRole('button', { name: 'Create account' }))
    expect(screen.getByText('The two passwords do not match.')).toBeInTheDocument()
    expect(screen.getByText('Accept the terms to continue.')).toBeInTheDocument()
    expect(screen.getByLabelText('Confirm password')).toHaveFocus()
  })

  it('goes to the verification page, which names the email', async () => {
    open('/sign-up')
    await userEvent.type(await screen.findByLabelText('Full name'), 'Othmen')
    await userEvent.type(screen.getByLabelText('Email'), 'othmen@example.com')
    await userEvent.type(screen.getByLabelText('Password'), 'lantern2026')
    await userEvent.type(screen.getByLabelText('Confirm password'), 'lantern2026')
    await userEvent.click(screen.getByLabelText('I agree to the terms and the privacy policy'))
    await userEvent.click(screen.getByRole('button', { name: 'Create account' }))
    expect(await screen.findByRole('heading', { name: 'Verify your email' })).toBeInTheDocument()
    expect(screen.getByText(/othmen@example\.com/)).toBeInTheDocument()
  })
})

describe('forgot password', () => {
  beforeEach(() => localStorage.clear())

  it('needs a valid email, then confirms without saying whether the account exists', async () => {
    open('/forgot-password')
    await userEvent.click(await screen.findByRole('button', { name: 'Send reset link' }))
    expect(screen.getByText('Enter your email address.')).toBeInTheDocument()
    await userEvent.type(screen.getByLabelText('Email'), 'othmen@example.com')
    await userEvent.click(screen.getByRole('button', { name: 'Send reset link' }))
    expect(await screen.findByRole('heading', { name: 'Check your email' })).toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent(
      'If there is an account for othmen@example.com',
    )
  })
})

describe('verify code', () => {
  beforeEach(() => localStorage.clear())

  it('needs six digits', async () => {
    open('/verify')
    await userEvent.type(await screen.findByLabelText('Verification code'), '12')
    await userEvent.click(screen.getByRole('button', { name: 'Verify' }))
    expect(screen.getByText('The code has 6 digits.')).toBeInTheDocument()
  })

  it('ignores letters and opens the overview with a good code', async () => {
    open('/verify')
    const field = await screen.findByLabelText('Verification code')
    await userEvent.type(field, 'ab123 456')
    expect(field).toHaveValue('123 456')
    await userEvent.click(screen.getByRole('button', { name: 'Verify' }))
    expect(await screen.findByRole('heading', { name: 'Overview' })).toBeInTheDocument()
  })

  it('makes you wait after asking for a new code', async () => {
    open('/verify')
    await userEvent.click(await screen.findByRole('button', { name: 'Resend code' }))
    const waiting = await screen.findByRole('button', { name: 'Resend in 30s' })
    expect(waiting).toBeDisabled()
  })
})

describe('the auth frame', () => {
  beforeEach(() => localStorage.clear())

  it('has no sidebar but switches theme and direction', async () => {
    open('/sign-in')
    await screen.findByRole('heading', { name: 'Sign in' })
    expect(screen.queryByRole('navigation', { name: 'Main' })).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Dark' }))
    expect(document.documentElement.dataset.theme).toBe('dark')
    await userEvent.click(screen.getByRole('button', { name: 'Right-to-left' }))
    expect(document.documentElement.dir).toBe('rtl')
    const header = screen.getAllByRole('banner')[0]
    expect(within(header).getByRole('link', { name: 'Cartlight' })).toHaveAttribute('href', '/')
  })
})

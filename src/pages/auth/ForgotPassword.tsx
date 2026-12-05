import { useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { requestPasswordReset } from '../../auth/authClient'
import {
  FORGOT_ORDER,
  firstInvalid,
  focusField,
  validateForgot,
  type FieldErrors,
  type ForgotField,
} from '../../auth/validate'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Input } from '../../components/ui/fields'
import { LinkButton } from '../../components/ui/LinkButton'
import { useDocumentTitle } from '../../lib/useDocumentTitle'

export default function ForgotPassword() {
  useDocumentTitle('Forgot password')
  const [email, setEmail] = useState('')
  const [errors, setErrors] = useState<FieldErrors<ForgotField>>({})
  const [failure, setFailure] = useState('')
  const [busy, setBusy] = useState(false)
  const [sentTo, setSentTo] = useState('')

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const found = validateForgot({ email })
    setErrors(found)
    setFailure('')
    const first = firstInvalid(found, FORGOT_ORDER)
    if (first) {
      focusField(form, first)
      return
    }
    setBusy(true)
    const result = await requestPasswordReset(email.trim())
    setBusy(false)
    if (!result.ok) {
      setFailure(result.message)
      return
    }
    setSentTo(email.trim())
  }

  if (sentTo) {
    return (
      <Card className="sm:p-8">
        <h1 className="font-display text-3xl font-bold tracking-tight">Check your email</h1>
        <p role="status" className="mt-2 text-muted">
          If there is an account for {sentTo}, we have sent a message with a link to choose a new
          password.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <LinkButton to="/verify" state={{ email: sentTo }}>
            Enter a code instead
          </LinkButton>
          <LinkButton to="/sign-in" variant="secondary">
            Back to sign in
          </LinkButton>
        </div>
      </Card>
    )
  }

  return (
    <Card className="sm:p-8">
      <h1 className="font-display text-3xl font-bold tracking-tight">Forgot your password?</h1>
      <p className="mt-2 text-muted">
        Enter your email and we will send you a link to choose a new one.
      </p>

      <form noValidate onSubmit={onSubmit} className="mt-6 flex flex-col gap-4">
        {failure && (
          <p role="alert" className="rounded-xl border border-hot px-3 py-2 text-sm text-hot">
            {failure}
          </p>
        )}
        <Input
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          error={errors.email}
          onChange={(event) => setEmail(event.target.value)}
        />
        <Button type="submit" disabled={busy} className="mt-2 w-full">
          {busy ? 'Sending…' : 'Send reset link'}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted">
        Remembered it?{' '}
        <Link to="/sign-in" className="font-medium text-link underline">
          Back to sign in
        </Link>
      </p>
    </Card>
  )
}

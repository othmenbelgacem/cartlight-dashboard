import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import { signUp } from '../../auth/authClient'
import {
  PASSWORD_MIN,
  SIGN_UP_ORDER,
  firstInvalid,
  focusField,
  validateSignUp,
  type FieldErrors,
  type SignUpField,
} from '../../auth/validate'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Checkbox } from '../../components/ui/Choices'
import { Input } from '../../components/ui/fields'
import { useDocumentTitle } from '../../lib/useDocumentTitle'

export default function SignUp() {
  useDocumentTitle('Sign up')
  const navigate = useNavigate()
  const [values, setValues] = useState({
    name: '',
    email: '',
    password: '',
    confirm: '',
    terms: false,
  })
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState<FieldErrors<SignUpField>>({})
  const [failure, setFailure] = useState('')
  const [busy, setBusy] = useState(false)

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const found = validateSignUp(values)
    setErrors(found)
    setFailure('')
    const first = firstInvalid(found, SIGN_UP_ORDER)
    if (first) {
      focusField(form, first)
      return
    }
    setBusy(true)
    const email = values.email.trim()
    const result = await signUp({ name: values.name.trim(), email, password: values.password })
    setBusy(false)
    if (!result.ok) {
      setFailure(result.message)
      return
    }
    navigate('/verify', { state: { email } })
  }

  const passwordType = showPassword ? 'text' : 'password'

  return (
    <Card className="sm:p-8">
      <h1 className="font-display text-3xl font-bold tracking-tight">Create your account</h1>
      <p className="mt-2 text-muted">
        Set up your shop in a minute. You can change everything later.
      </p>

      <form noValidate onSubmit={onSubmit} className="mt-6 flex flex-col gap-4">
        {failure && (
          <p role="alert" className="rounded-xl border border-hot px-3 py-2 text-sm text-hot">
            {failure}
          </p>
        )}
        <Input
          label="Full name"
          name="name"
          autoComplete="name"
          value={values.name}
          error={errors.name}
          onChange={(event) => setValues({ ...values, name: event.target.value })}
        />
        <Input
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          value={values.email}
          error={errors.email}
          onChange={(event) => setValues({ ...values, email: event.target.value })}
        />
        <Input
          label="Password"
          name="password"
          type={passwordType}
          autoComplete="new-password"
          hint={`At least ${PASSWORD_MIN} characters, with a letter and a number.`}
          value={values.password}
          error={errors.password}
          onChange={(event) => setValues({ ...values, password: event.target.value })}
        />
        <Input
          label="Confirm password"
          name="confirm"
          type={passwordType}
          autoComplete="new-password"
          value={values.confirm}
          error={errors.confirm}
          onChange={(event) => setValues({ ...values, confirm: event.target.value })}
        />
        <Checkbox
          label="Show passwords"
          checked={showPassword}
          onChange={(event) => setShowPassword(event.target.checked)}
        />
        <div className="flex flex-col gap-1.5">
          <Checkbox
            label="I agree to the terms and the privacy policy"
            name="terms"
            checked={values.terms}
            aria-invalid={errors.terms ? true : undefined}
            aria-describedby={errors.terms ? 'terms-message' : undefined}
            onChange={(event) => setValues({ ...values, terms: event.target.checked })}
          />
          {errors.terms && (
            <p id="terms-message" className="text-sm text-hot">
              {errors.terms}
            </p>
          )}
        </div>
        <Button type="submit" disabled={busy} className="mt-2 w-full">
          {busy ? 'Creating account…' : 'Create account'}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted">
        Already have an account?{' '}
        <Link to="/sign-in" className="font-medium text-link underline">
          Sign in
        </Link>
      </p>
    </Card>
  )
}

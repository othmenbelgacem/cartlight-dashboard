import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import { signIn } from '../../auth/authClient'
import {
  SIGN_IN_ORDER,
  firstInvalid,
  focusField,
  validateSignIn,
  type FieldErrors,
  type SignInField,
} from '../../auth/validate'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Checkbox } from '../../components/ui/Choices'
import { Input } from '../../components/ui/fields'
import { useToast } from '../../components/ui/toast-context'
import { useDocumentTitle } from '../../lib/useDocumentTitle'

export default function SignIn() {
  useDocumentTitle('Sign in')
  const navigate = useNavigate()
  const toast = useToast()
  const [values, setValues] = useState({ email: '', password: '', remember: true })
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState<FieldErrors<SignInField>>({})
  const [failure, setFailure] = useState('')
  const [busy, setBusy] = useState(false)

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const found = validateSignIn(values)
    setErrors(found)
    setFailure('')
    const first = firstInvalid(found, SIGN_IN_ORDER)
    if (first) {
      focusField(form, first)
      return
    }
    setBusy(true)
    const result = await signIn({ ...values, email: values.email.trim() })
    setBusy(false)
    if (!result.ok) {
      setFailure(result.message)
      return
    }
    toast({ title: 'Welcome back' })
    navigate('/')
  }

  return (
    <Card className="sm:p-8">
      <h1 className="font-display text-3xl font-bold tracking-tight">Sign in</h1>
      <p className="mt-2 text-muted">Welcome back. Enter your details to open your shop.</p>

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
          value={values.email}
          error={errors.email}
          onChange={(event) => setValues({ ...values, email: event.target.value })}
        />
        <Input
          label="Password"
          name="password"
          type={showPassword ? 'text' : 'password'}
          autoComplete="current-password"
          value={values.password}
          error={errors.password}
          onChange={(event) => setValues({ ...values, password: event.target.value })}
        />
        <Checkbox
          label="Show password"
          checked={showPassword}
          onChange={(event) => setShowPassword(event.target.checked)}
        />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Checkbox
            label="Keep me signed in"
            checked={values.remember}
            onChange={(event) => setValues({ ...values, remember: event.target.checked })}
          />
          <Link to="/forgot-password" className="text-sm font-medium text-link underline">
            Forgot password?
          </Link>
        </div>
        <Button type="submit" disabled={busy} className="mt-2 w-full">
          {busy ? 'Signing in…' : 'Sign in'}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted">
        New to Cartlight?{' '}
        <Link to="/sign-up" className="font-medium text-link underline">
          Create an account
        </Link>
      </p>
    </Card>
  )
}

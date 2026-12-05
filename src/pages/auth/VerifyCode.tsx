import { useEffect, useState, type FormEvent } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { resendCode, verifyCode } from '../../auth/authClient'
import {
  CODE_LENGTH,
  CODE_ORDER,
  cleanCode,
  firstInvalid,
  focusField,
  validateCode,
  type CodeField,
  type FieldErrors,
} from '../../auth/validate'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Input } from '../../components/ui/fields'
import { useToast } from '../../components/ui/toast-context'
import { useDocumentTitle } from '../../lib/useDocumentTitle'

const RESEND_WAIT = 30

export default function VerifyCode() {
  useDocumentTitle('Verify your email')
  const navigate = useNavigate()
  const toast = useToast()
  const { state } = useLocation()
  const email = typeof state?.email === 'string' ? state.email : ''
  const [code, setCode] = useState('')
  const [errors, setErrors] = useState<FieldErrors<CodeField>>({})
  const [failure, setFailure] = useState('')
  const [busy, setBusy] = useState(false)
  const [cooldown, setCooldown] = useState(0)

  useEffect(() => {
    if (cooldown <= 0) return
    const timer = window.setTimeout(() => setCooldown((seconds) => seconds - 1), 1000)
    return () => window.clearTimeout(timer)
  }, [cooldown])

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const found = validateCode({ code })
    setErrors(found)
    setFailure('')
    const first = firstInvalid(found, CODE_ORDER)
    if (first) {
      focusField(form, first)
      return
    }
    setBusy(true)
    const result = await verifyCode(cleanCode(code))
    setBusy(false)
    if (!result.ok) {
      setFailure(result.message)
      return
    }
    toast({ title: 'Email verified' })
    navigate('/')
  }

  async function onResend() {
    setFailure('')
    const result = await resendCode()
    if (!result.ok) {
      setFailure(result.message)
      return
    }
    toast({ title: 'A new code is on its way' })
    setCooldown(RESEND_WAIT)
  }

  return (
    <Card className="sm:p-8">
      <h1 className="font-display text-3xl font-bold tracking-tight">Verify your email</h1>
      <p className="mt-2 text-muted">
        {email
          ? `We sent a ${CODE_LENGTH}-digit code to ${email}.`
          : `We sent a ${CODE_LENGTH}-digit code to your email.`}{' '}
        Enter it below.
      </p>

      <form noValidate onSubmit={onSubmit} className="mt-6 flex flex-col gap-4">
        {failure && (
          <p role="alert" className="rounded-xl border border-hot px-3 py-2 text-sm text-hot">
            {failure}
          </p>
        )}
        <Input
          label="Verification code"
          name="code"
          inputMode="numeric"
          autoComplete="one-time-code"
          placeholder="123456"
          maxLength={CODE_LENGTH + 1}
          hint="This is a demo, so any 6 digits work."
          value={code}
          error={errors.code}
          onChange={(event) => setCode(event.target.value.replace(/[^\d\s]/g, ''))}
        />
        <Button type="submit" disabled={busy} className="mt-2 w-full">
          {busy ? 'Checking…' : 'Verify'}
        </Button>
      </form>

      <div className="mt-6 flex items-center justify-center gap-2 text-sm text-muted">
        <span>Did not get a code?</span>
        <Button variant="ghost" size="sm" disabled={cooldown > 0} onClick={onResend}>
          {cooldown > 0 ? `Resend in ${cooldown}s` : 'Resend code'}
        </Button>
      </div>
    </Card>
  )
}

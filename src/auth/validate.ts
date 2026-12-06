export type FieldErrors<Name extends string> = Partial<Record<Name, string>>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** `what` completes "Enter ...", for example "the support email address". */
export function checkEmail(value: string, what = 'your email address'): string | undefined {
  const email = value.trim()
  if (!email) return `Enter ${what}.`
  if (!EMAIL.test(email)) return 'Enter an email address like name@example.com.'
  return undefined
}

export type SignInField = 'email' | 'password'
/** The order of the fields on screen, so the first mistake can get the keyboard focus. */
export const SIGN_IN_ORDER: SignInField[] = ['email', 'password']

export function validateSignIn(values: { email: string; password: string }) {
  const errors: FieldErrors<SignInField> = {}
  const email = checkEmail(values.email)
  if (email) errors.email = email
  if (!values.password) errors.password = 'Enter your password.'
  return errors
}

export type SignUpField = 'name' | 'email' | 'password' | 'confirm' | 'terms'
export const SIGN_UP_ORDER: SignUpField[] = ['name', 'email', 'password', 'confirm', 'terms']

export const PASSWORD_MIN = 8

export function validateSignUp(values: {
  name: string
  email: string
  password: string
  confirm: string
  terms: boolean
}) {
  const errors: FieldErrors<SignUpField> = {}
  if (!values.name.trim()) errors.name = 'Enter your name.'
  const email = checkEmail(values.email)
  if (email) errors.email = email
  if (values.password.length < PASSWORD_MIN) {
    errors.password = `Use at least ${PASSWORD_MIN} characters.`
  } else if (!/[A-Za-z]/.test(values.password) || !/\d/.test(values.password)) {
    errors.password = 'Include at least one letter and one number.'
  }
  if (!values.confirm) errors.confirm = 'Enter the password again.'
  else if (values.confirm !== values.password) errors.confirm = 'The two passwords do not match.'
  if (!values.terms) errors.terms = 'Accept the terms to continue.'
  return errors
}

export type ForgotField = 'email'
export const FORGOT_ORDER: ForgotField[] = ['email']

export function validateForgot(values: { email: string }) {
  const errors: FieldErrors<ForgotField> = {}
  const email = checkEmail(values.email)
  if (email) errors.email = email
  return errors
}

export const CODE_LENGTH = 6

/** The code may be typed with spaces ("123 456"). Only the digits count. */
export function cleanCode(value: string) {
  return value.replace(/\D/g, '')
}

export type CodeField = 'code'
export const CODE_ORDER: CodeField[] = ['code']

export function validateCode(values: { code: string }) {
  const errors: FieldErrors<CodeField> = {}
  const digits = cleanCode(values.code)
  if (!digits) errors.code = `Enter the ${CODE_LENGTH}-digit code.`
  else if (digits.length !== CODE_LENGTH) errors.code = `The code has ${CODE_LENGTH} digits.`
  return errors
}

/** The first field with a mistake, in screen order. */
export function firstInvalid<Name extends string>(
  errors: FieldErrors<Name>,
  order: readonly Name[],
): Name | undefined {
  return order.find((name) => errors[name])
}

/** Moves the keyboard focus to the form control with this `name`. */
export function focusField(form: HTMLFormElement, name: string) {
  const control = form.elements.namedItem(name)
  if (control instanceof HTMLElement) control.focus()
}

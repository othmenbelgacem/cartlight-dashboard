import { checkEmail, type FieldErrors } from '../../auth/validate'
import type { Profile, Store } from '../../data/settings'

export const BIO_MAX = 160
export const ADDRESS_MAX = 200

/** A phone number is optional. If there is one it needs at least 6 digits and only normal phone characters. */
function checkPhone(value: string): string | undefined {
  const phone = value.trim()
  if (!phone) return undefined
  const digits = phone.replace(/\D/g, '')
  if (!/^[\d\s()+.-]+$/.test(phone) || digits.length < 6) {
    return 'Enter a phone number like +216 71 000 000.'
  }
  return undefined
}

export type ProfileField = keyof Profile
export const PROFILE_ORDER: ProfileField[] = ['name', 'email', 'phone', 'bio']

export function validateProfile(values: Profile) {
  const errors: FieldErrors<ProfileField> = {}
  if (!values.name.trim()) errors.name = 'Enter your name.'
  const email = checkEmail(values.email)
  if (email) errors.email = email
  const phone = checkPhone(values.phone)
  if (phone) errors.phone = phone
  if (values.bio.length > BIO_MAX) errors.bio = `Keep it under ${BIO_MAX} characters.`
  return errors
}

export type StoreField = keyof Store
export const STORE_ORDER: StoreField[] = ['name', 'supportEmail', 'phone', 'address', 'timezone']

export function validateStore(values: Store) {
  const errors: FieldErrors<StoreField> = {}
  if (!values.name.trim()) errors.name = 'Enter the store name.'
  const email = checkEmail(values.supportEmail, 'the support email address')
  if (email) errors.supportEmail = email
  const phone = checkPhone(values.phone)
  if (phone) errors.phone = phone
  if (values.address.length > ADDRESS_MAX) {
    errors.address = `Keep it under ${ADDRESS_MAX} characters.`
  }
  return errors
}

export type InviteField = 'email'

/** `existing` holds the emails that are already on the team. */
export function validateInvite(values: { email: string }, existing: string[]) {
  const errors: FieldErrors<InviteField> = {}
  const email = checkEmail(values.email, 'the email address of the person to invite')
  if (email) errors.email = email
  else if (existing.some((other) => other.toLowerCase() === values.email.trim().toLowerCase())) {
    errors.email = 'This person is already on the team.'
  }
  return errors
}

/** "mehdi.ayari@example.com" becomes "Mehdi Ayari", a name to show until the person sets their own. */
export function nameFromEmail(email: string) {
  const local = email.split('@')[0] ?? ''
  return local
    .split(/[._-]+/)
    .filter(Boolean)
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(' ')
}

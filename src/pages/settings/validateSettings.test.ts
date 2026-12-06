import { describe, expect, it } from 'vitest'
import { defaultProfile, defaultStore } from '../../data/settings'
import {
  BIO_MAX,
  nameFromEmail,
  validateInvite,
  validateProfile,
  validateStore,
} from './validateSettings'

describe('profile rules', () => {
  it('accepts the sample profile', () => {
    expect(validateProfile(defaultProfile)).toEqual({})
  })

  it('needs a name and a real email', () => {
    const errors = validateProfile({ ...defaultProfile, name: '  ', email: 'nope' })
    expect(errors.name).toBe('Enter your name.')
    expect(errors.email).toBe('Enter an email address like name@example.com.')
  })

  it('lets the phone be empty but checks it when there is one', () => {
    expect(validateProfile({ ...defaultProfile, phone: '' })).toEqual({})
    expect(validateProfile({ ...defaultProfile, phone: '+216 71 000 000' })).toEqual({})
    expect(validateProfile({ ...defaultProfile, phone: 'call me' }).phone).toBe(
      'Enter a phone number like +216 71 000 000.',
    )
    expect(validateProfile({ ...defaultProfile, phone: '12' }).phone).toBeDefined()
  })

  it('keeps the bio short', () => {
    expect(validateProfile({ ...defaultProfile, bio: 'a'.repeat(BIO_MAX) })).toEqual({})
    expect(validateProfile({ ...defaultProfile, bio: 'a'.repeat(BIO_MAX + 1) }).bio).toBe(
      'Keep it under 160 characters.',
    )
  })
})

describe('store rules', () => {
  it('accepts the sample store', () => {
    expect(validateStore(defaultStore)).toEqual({})
  })

  it('names what is missing in words that fit the store', () => {
    const errors = validateStore({ ...defaultStore, name: '', supportEmail: '' })
    expect(errors.name).toBe('Enter the store name.')
    expect(errors.supportEmail).toBe('Enter the support email address.')
  })
})

describe('invitation rules', () => {
  const existing = ['othmen@example.com']

  it('needs an email address', () => {
    expect(validateInvite({ email: '' }, existing).email).toBe(
      'Enter the email address of the person to invite.',
    )
    expect(validateInvite({ email: 'abc' }, existing).email).toBe(
      'Enter an email address like name@example.com.',
    )
  })

  it('refuses someone who is already on the team, whatever the letter case', () => {
    expect(validateInvite({ email: ' Othmen@Example.com ' }, existing).email).toBe(
      'This person is already on the team.',
    )
    expect(validateInvite({ email: 'new@example.com' }, existing)).toEqual({})
  })

  it('makes a readable name from an email', () => {
    expect(nameFromEmail('mehdi.ayari@example.com')).toBe('Mehdi Ayari')
    expect(nameFromEmail('sara@example.com')).toBe('Sara')
  })
})

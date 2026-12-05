import { describe, expect, it } from 'vitest'
import {
  SIGN_UP_ORDER,
  cleanCode,
  firstInvalid,
  validateCode,
  validateForgot,
  validateSignIn,
  validateSignUp,
} from './validate'

const goodSignUp = {
  name: 'Othmen',
  email: 'othmen@example.com',
  password: 'lantern2026',
  confirm: 'lantern2026',
  terms: true,
}

describe('sign-in rules', () => {
  it('asks for both fields when they are empty', () => {
    expect(validateSignIn({ email: '', password: '' })).toEqual({
      email: 'Enter your email address.',
      password: 'Enter your password.',
    })
  })

  it('rejects an email that is not an address, and accepts one with spaces around it', () => {
    expect(validateSignIn({ email: 'othmen', password: 'x' }).email).toBe(
      'Enter an email address like name@example.com.',
    )
    expect(validateSignIn({ email: '  a@b.co  ', password: 'x' })).toEqual({})
  })
})

describe('sign-up rules', () => {
  it('accepts a complete form', () => {
    expect(validateSignUp(goodSignUp)).toEqual({})
  })

  it('checks the password length, then letters and numbers', () => {
    expect(validateSignUp({ ...goodSignUp, password: 'abc1', confirm: 'abc1' }).password).toBe(
      'Use at least 8 characters.',
    )
    expect(
      validateSignUp({ ...goodSignUp, password: 'onlyletters', confirm: 'onlyletters' }).password,
    ).toBe('Include at least one letter and one number.')
    expect(
      validateSignUp({ ...goodSignUp, password: '12345678', confirm: '12345678' }).password,
    ).toBe('Include at least one letter and one number.')
  })

  it('checks that the two passwords match and that the terms are accepted', () => {
    const errors = validateSignUp({ ...goodSignUp, confirm: 'other2026x', terms: false })
    expect(errors.confirm).toBe('The two passwords do not match.')
    expect(errors.terms).toBe('Accept the terms to continue.')
  })

  it('finds the first mistake in screen order', () => {
    const errors = validateSignUp({ ...goodSignUp, email: '', confirm: '' })
    expect(firstInvalid(errors, SIGN_UP_ORDER)).toBe('email')
    expect(firstInvalid({}, SIGN_UP_ORDER)).toBeUndefined()
  })
})

describe('forgot-password and code rules', () => {
  it('needs a valid email', () => {
    expect(validateForgot({ email: '' }).email).toBe('Enter your email address.')
    expect(validateForgot({ email: 'a@b.co' })).toEqual({})
  })

  it('needs exactly six digits, with or without spaces', () => {
    expect(validateCode({ code: '' }).code).toBe('Enter the 6-digit code.')
    expect(validateCode({ code: '12 34' }).code).toBe('The code has 6 digits.')
    expect(validateCode({ code: '123 456' })).toEqual({})
    expect(cleanCode('123 456')).toBe('123456')
  })
})

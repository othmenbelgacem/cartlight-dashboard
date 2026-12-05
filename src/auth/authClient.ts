// The single place to connect your own sign-in service.
//
// In this demo every function waits a moment, as a server would, and then succeeds.
// To use a real service, call it inside each function and return `{ ok: false, message }`
// when it refuses, for example `{ ok: false, message: 'Wrong email or password.' }`.
// The pages show that message above the form. No keys and no network calls live in this template.

export type AuthResult = { ok: true } | { ok: false; message: string }

const DELAY = import.meta.env.MODE === 'test' ? 0 : 600

function pause() {
  return new Promise<void>((resolve) => setTimeout(resolve, DELAY))
}

export async function signIn(_credentials: {
  email: string
  password: string
  remember: boolean
}): Promise<AuthResult> {
  await pause()
  return { ok: true }
}

export async function signUp(_account: {
  name: string
  email: string
  password: string
}): Promise<AuthResult> {
  await pause()
  return { ok: true }
}

export async function requestPasswordReset(_email: string): Promise<AuthResult> {
  await pause()
  return { ok: true }
}

export async function verifyCode(_code: string): Promise<AuthResult> {
  await pause()
  return { ok: true }
}

export async function resendCode(): Promise<AuthResult> {
  await pause()
  return { ok: true }
}

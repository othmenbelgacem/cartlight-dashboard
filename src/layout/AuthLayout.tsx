import { Suspense } from 'react'
import { Link, Outlet } from 'react-router'
import { useThemeSettings } from '../theme/useThemeSettings'
import { AppearanceControls } from './AppearanceControls'
import { RouteErrorBoundary } from '../components/ErrorBoundary'
import { FormSkeleton } from '../components/ui/PageSkeletons'

function Logo() {
  return (
    <Link to="/" className="inline-flex items-center gap-3 rounded-xl">
      <svg viewBox="0 0 32 32" className="size-9 shrink-0" aria-hidden="true">
        <path d="M8 27V16a8 8 0 0 1 16 0v11z" fill="var(--accent)" />
      </svg>
      <span className="font-display text-xl font-bold tracking-tight">Cartlight</span>
    </Link>
  )
}

/** The signature picture: a shop window that is lit up at night. Decorative only. */
function ShopWindow() {
  return (
    <svg viewBox="0 0 260 330" className="h-auto w-64 max-w-full" aria-hidden="true">
      <defs>
        <radialGradient id="auth-glow" cx="50%" cy="55%" r="55%">
          <stop offset="0%" style={{ stopColor: 'var(--accent)', stopOpacity: 0.4 }} />
          <stop offset="100%" style={{ stopColor: 'var(--accent)', stopOpacity: 0 }} />
        </radialGradient>
        <linearGradient id="auth-lit" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" style={{ stopColor: 'var(--accent)', stopOpacity: 0.85 }} />
          <stop offset="100%" style={{ stopColor: 'var(--accent)', stopOpacity: 0.1 }} />
        </linearGradient>
      </defs>
      <circle cx="130" cy="190" r="150" fill="url(#auth-glow)" />
      <path d="M30 320V130a100 100 0 0 1 200 0v190z" fill="var(--surface)" />
      <path d="M44 320V132a86 86 0 0 1 172 0v188z" fill="url(#auth-lit)" />
      <path
        d="M30 320V130a100 100 0 0 1 200 0v190z"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="8"
      />
      <rect x="44" y="236" width="172" height="6" fill="var(--fg)" opacity="0.8" />
      <rect x="44" y="168" width="172" height="6" fill="var(--fg)" opacity="0.8" />
      <rect x="64" y="204" width="26" height="32" rx="6" fill="var(--fg)" opacity="0.8" />
      <path d="M112 236v-22a18 18 0 0 1 36 0v22z" fill="var(--fg)" opacity="0.8" />
      <rect x="170" y="196" width="28" height="40" rx="4" fill="var(--fg)" opacity="0.8" />
      <circle cx="84" cy="150" r="9" fill="var(--fg)" opacity="0.8" />
      <rect x="116" y="136" width="28" height="32" rx="14" fill="var(--fg)" opacity="0.8" />
      <circle cx="12" cy="40" r="3" fill="var(--accent)" opacity="0.7" />
      <circle cx="244" cy="70" r="2.5" fill="var(--accent)" opacity="0.7" />
      <circle cx="226" cy="14" r="2" fill="var(--accent)" opacity="0.7" />
      <circle cx="40" cy="96" r="2" fill="var(--accent)" opacity="0.7" />
    </svg>
  )
}

/** The frame for sign-in, account and status pages: no sidebar, a picture beside the content. */
export default function AuthLayout() {
  const { theme, setTheme, dir, setDir } = useThemeSettings()

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent"
      >
        Skip to content
      </a>

      <aside
        aria-hidden="true"
        className="hidden flex-col items-center justify-center gap-8 overflow-hidden border-e border-line bg-raised p-12 text-center lg:flex"
      >
        <ShopWindow />
        <div>
          <p className="font-display text-3xl font-bold tracking-tight">Open late, every night.</p>
          <p className="mx-auto mt-2 max-w-xs text-muted">
            Your shop at a glance, with the season goal always lit.
          </p>
        </div>
      </aside>

      <div className="flex min-h-screen flex-col">
        <header className="flex items-center justify-between gap-3 p-4 sm:p-6">
          <Logo />
          <AppearanceControls theme={theme} setTheme={setTheme} dir={dir} setDir={setDir} />
        </header>
        <main
          id="main"
          tabIndex={-1}
          className="flex flex-1 items-center justify-center p-4 pb-12 sm:p-6 sm:pb-16"
        >
          <div className="w-full max-w-md">
            <RouteErrorBoundary>
              <Suspense
                fallback={
                  <div role="status" aria-busy="true" aria-label="Loading page">
                    <FormSkeleton />
                  </div>
                }
              >
                <Outlet />
              </Suspense>
            </RouteErrorBoundary>
          </div>
        </main>
      </div>
    </div>
  )
}

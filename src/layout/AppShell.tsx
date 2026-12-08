import { Fragment, Suspense, lazy, useEffect, useState } from 'react'
import {
  ChevronRight,
  CloudSnow,
  Files,
  Languages,
  Menu,
  PanelLeftClose,
  Search,
  Sparkles,
} from 'lucide-react'
import { Link, Outlet, useLocation, useNavigate } from 'react-router'
import { CommandPalette, type Command } from '../components/ui/CommandPalette'
import { Snowfall } from '../components/ui/Snowfall'
import { THEMES, useThemeSettings } from '../theme/useThemeSettings'
import { AppearanceControls } from './AppearanceControls'
import { ALL_NAV, DEMO_PAGES } from './nav'
import Sidebar from './Sidebar'
import { THEME_META } from './themeMeta'
import { usePageTrail } from './usePageTitle'
import { NotificationsCenter } from '../notifications/NotificationsCenter'
import { RouteErrorBoundary } from '../components/ErrorBoundary'
import { PageSkeleton } from '../components/ui/PageSkeletons'

// The assistant loads the first time someone opens it, so it does not slow down the first visit.
const AssistantPanel = lazy(() => import('../ai/AssistantPanel'))

const SHORTCUT = /Mac|iPhone|iPad/.test(navigator.userAgent) ? '⌘K' : 'Ctrl K'

function Breadcrumbs() {
  const trail = usePageTrail()

  return (
    <nav aria-label="Breadcrumb" className="hidden min-w-0 sm:block">
      <ol className="flex items-center gap-1.5 text-sm">
        <li className="text-muted">Cartlight</li>
        {trail.map((crumb, index) => {
          const last = index === trail.length - 1
          return (
            <Fragment key={crumb.label}>
              <li aria-hidden="true">
                <ChevronRight size={14} className="text-muted rtl:rotate-180" />
              </li>
              <li
                aria-current={last ? 'page' : undefined}
                className={last ? 'truncate font-medium' : 'text-muted'}
              >
                {crumb.to && !last ? (
                  <Link to={crumb.to} className="underline-offset-4 hover:underline">
                    {crumb.label}
                  </Link>
                ) : (
                  crumb.label
                )}
              </li>
            </Fragment>
          )
        })}
      </ol>
    </nav>
  )
}

export default function AppShell() {
  // The Settings page reads and changes the same settings, so it receives them through the outlet.
  const settings = useThemeSettings()
  const { theme, setTheme, dir, setDir, snow, setSnow } = settings
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(false)
  const [paletteOpen, setPaletteOpen] = useState(false)
  // 'never' until it is first opened. After that it stays loaded, so the conversation is kept.
  const [assistant, setAssistant] = useState<'never' | 'open' | 'closed'>('never')

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [menuOpen])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setPaletteOpen((open) => !open)
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  const commands: Command[] = [
    ...ALL_NAV.map(({ path, label, Icon }) => ({
      id: `go-${path}`,
      label: `Go to ${label}`,
      group: 'Pages',
      icon: <Icon size={18} />,
      run: () => navigate(path),
    })),
    ...DEMO_PAGES.map(({ path, label }) => ({
      id: `open-${path}`,
      label: `Open ${label}`,
      group: 'Pages',
      icon: <Files size={18} />,
      keywords: 'auth account error status',
      run: () => navigate(path),
    })),
    ...THEMES.map((name) => {
      const { label, Icon } = THEME_META[name]
      return {
        id: `theme-${name}`,
        label: `Switch to ${label} theme`,
        group: 'Appearance',
        icon: <Icon size={18} />,
        keywords: 'color mode',
        run: () => setTheme(name),
      }
    }),
    {
      id: 'direction',
      label: dir === 'rtl' ? 'Switch to left-to-right' : 'Switch to right-to-left',
      group: 'Appearance',
      icon: <Languages size={18} />,
      keywords: 'direction arabic rtl ltr language',
      run: () => setDir(dir === 'rtl' ? 'ltr' : 'rtl'),
    },
    ...(theme === 'holiday'
      ? [
          {
            id: 'snow',
            label: snow ? 'Turn snow off' : 'Turn snow on',
            group: 'Appearance',
            icon: <CloudSnow size={18} />,
            keywords: 'snowfall effect christmas',
            run: () => setSnow((value) => !value),
          },
        ]
      : []),
    {
      id: 'assistant',
      label: 'Open assistant',
      group: 'Tools',
      icon: <Sparkles size={18} />,
      keywords: 'ai chat ask help questions',
      run: () => setAssistant('open'),
    },
    {
      id: 'sidebar',
      label: collapsed ? 'Expand sidebar' : 'Collapse sidebar',
      group: 'Layout',
      icon: <PanelLeftClose size={18} className="rtl:-scale-x-100" />,
      keywords: 'menu navigation',
      run: () => setCollapsed((value) => !value),
    },
  ]

  return (
    <div className="min-h-screen lg:flex">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent"
      >
        Skip to content
      </a>

      <Sidebar
        open={menuOpen}
        collapsed={collapsed}
        onClose={() => setMenuOpen(false)}
        onToggleCollapsed={() => setCollapsed((value) => !value)}
        mobileExtras={
          <div className="flex flex-col gap-3">
            <p className="px-1 text-xs font-medium tracking-wide text-muted uppercase">
              Appearance
            </p>
            <AppearanceControls
              theme={theme}
              setTheme={setTheme}
              dir={dir}
              setDir={setDir}
              snow={snow}
              setSnow={setSnow}
            />
            <Link
              to="/settings?tab=appearance"
              onClick={() => setMenuOpen(false)}
              className="px-1 text-sm font-medium text-link underline"
            >
              More appearance options
            </Link>
          </div>
        }
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-2 border-b border-line bg-bg/85 px-3 backdrop-blur sm:gap-3 sm:px-6 lg:px-8">
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="sidebar"
            onClick={() => setMenuOpen(true)}
            className="rounded-full p-2 text-muted hover:bg-raised hover:text-fg lg:hidden"
          >
            <Menu size={20} />
          </button>

          <Breadcrumbs />

          <div className="ms-auto flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              aria-label={`Search ${SHORTCUT}`}
              onClick={() => setPaletteOpen(true)}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-surface p-2.5 text-sm text-muted transition-colors hover:text-fg md:px-4 md:py-2"
            >
              <Search size={18} />
              <span className="hidden md:inline">Search</span>{' '}
              <kbd className="hidden rounded-md border border-line bg-raised px-1.5 py-0.5 font-sans text-xs lg:inline">
                {SHORTCUT}
              </kbd>
            </button>
            <NotificationsCenter />
            <button
              type="button"
              aria-label="Open assistant"
              aria-haspopup="dialog"
              onClick={() => setAssistant('open')}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-surface p-2.5 text-sm text-muted transition-colors hover:text-fg md:px-4 md:py-2"
            >
              <Sparkles size={18} />
              <span className="hidden md:inline">Assistant</span>
            </button>
            <div className="hidden sm:block">
              <AppearanceControls
                theme={theme}
                setTheme={setTheme}
                dir={dir}
                setDir={setDir}
                snow={snow}
                setSnow={setSnow}
              />
            </div>
          </div>
        </header>

        <main id="main" tabIndex={-1} className="mx-auto w-full max-w-7xl flex-1 p-4 sm:p-6 lg:p-8">
          <RouteErrorBoundary>
            <Suspense
              fallback={
                <div role="status" aria-busy="true" aria-label="Loading page">
                  <PageSkeleton />
                </div>
              }
            >
              <div key={pathname} className="animate-rise">
                <Outlet context={settings} />
              </div>
            </Suspense>
          </RouteErrorBoundary>
        </main>
      </div>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        commands={commands}
      />
      {assistant !== 'never' && (
        <Suspense fallback={null}>
          <AssistantPanel open={assistant === 'open'} onClose={() => setAssistant('closed')} />
        </Suspense>
      )}
      {theme === 'holiday' && snow && <Snowfall />}
    </div>
  )
}

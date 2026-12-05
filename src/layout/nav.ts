import {
  ChartColumn,
  Files,
  LayoutDashboard,
  Package,
  Palette,
  Settings,
  Shapes,
  ShoppingBag,
  Users,
  type LucideIcon,
} from 'lucide-react'

export type NavItem = { path: string; label: string; Icon: LucideIcon }

export const STORE_NAV: NavItem[] = [
  { path: '/', label: 'Overview', Icon: LayoutDashboard },
  { path: '/orders', label: 'Orders', Icon: ShoppingBag },
  { path: '/products', label: 'Products', Icon: Package },
  { path: '/customers', label: 'Customers', Icon: Users },
  { path: '/analytics', label: 'Analytics', Icon: ChartColumn },
]

export const SYSTEM_NAV: NavItem[] = [
  { path: '/settings', label: 'Settings', Icon: Settings },
  { path: '/pages', label: 'Auth & status pages', Icon: Files },
  { path: '/foundation', label: 'Design foundation', Icon: Palette },
  { path: '/components', label: 'Components', Icon: Shapes },
]

export const ALL_NAV: NavItem[] = [...STORE_NAV, ...SYSTEM_NAV]

export type DemoPage = { path: string; label: string; description: string }

/** Pages that have no sidebar. The "Auth & status pages" page lists them, and the command palette opens them. */
export const DEMO_PAGES: DemoPage[] = [
  {
    path: '/sign-in',
    label: 'Sign in',
    description: 'Email and password, with a show-password option and keep me signed in.',
  },
  {
    path: '/sign-up',
    label: 'Sign up',
    description: 'A new account with name, email, a checked password and the terms.',
  },
  {
    path: '/forgot-password',
    label: 'Forgot password',
    description: 'Ask for a reset link by email, then see the confirmation.',
  },
  {
    path: '/verify',
    label: 'Verify code',
    description: 'Enter the 6-digit code from an email, with a resend timer.',
  },
  {
    path: '/404',
    label: 'Page not found',
    description: 'What visitors see for an address that does not exist.',
  },
  {
    path: '/500',
    label: 'Server error',
    description: 'What visitors see when something breaks on the server.',
  },
  {
    path: '/maintenance',
    label: 'Maintenance',
    description: 'A page for planned downtime, with a countdown to reopening.',
  },
]

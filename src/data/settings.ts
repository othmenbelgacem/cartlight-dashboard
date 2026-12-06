export type Profile = { name: string; email: string; phone: string; bio: string }

export type Store = {
  name: string
  supportEmail: string
  phone: string
  address: string
  timezone: string
}

export type NotificationEvent = { id: string; label: string; hint: string }

export const NOTIFICATION_EVENTS: NotificationEvent[] = [
  { id: 'new-order', label: 'New order', hint: 'Someone placed an order.' },
  { id: 'cancelled-order', label: 'Cancelled order', hint: 'An order was cancelled.' },
  { id: 'low-stock', label: 'Low stock', hint: 'A product is running out.' },
  { id: 'new-customer', label: 'New customer', hint: 'Someone made their first order.' },
  { id: 'weekly-report', label: 'Weekly report', hint: 'A summary of the week.' },
]

export type Channel = 'email' | 'app'
export type ReportDay = 'Monday' | 'Sunday'

export type NotificationPrefs = {
  paused: boolean
  reportDay: ReportDay
  events: Record<string, Record<Channel, boolean>>
}

export const TIMEZONES = [
  { value: 'Africa/Tunis', label: 'Tunis (UTC+1)' },
  { value: 'Europe/Paris', label: 'Paris (UTC+1)' },
  { value: 'Europe/London', label: 'London (UTC+0)' },
  { value: 'America/New_York', label: 'New York (UTC−5)' },
]

export const defaultProfile: Profile = {
  name: 'Othmen Belgacem',
  email: 'othmen@example.com',
  phone: '+216 71 000 000',
  bio: 'I run a small shop of handmade goods from Tunisia.',
}

export const defaultStore: Store = {
  name: 'Cartlight Shop',
  supportEmail: 'help@example.com',
  phone: '+216 71 000 111',
  address: '12 Rue de la Médina\n1008 Tunis, Tunisia',
  timezone: 'Africa/Tunis',
}

export const defaultNotifications: NotificationPrefs = {
  paused: false,
  reportDay: 'Monday',
  events: {
    'new-order': { email: true, app: true },
    'cancelled-order': { email: true, app: true },
    'low-stock': { email: true, app: true },
    'new-customer': { email: false, app: true },
    'weekly-report': { email: true, app: false },
  },
}

export type PlanId = 'starter' | 'growth' | 'scale'

export type Plan = {
  id: PlanId
  name: string
  /** Price per month, in TND. */
  price: number
  summary: string
  limits: { products: number; members: number }
  features: string[]
}

export const PLANS: Plan[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: 29,
    summary: 'For a small shop that is just getting going.',
    limits: { products: 50, members: 3 },
    features: ['Up to 50 products', '3 team members', 'Email support'],
  },
  {
    id: 'growth',
    name: 'Growth',
    price: 79,
    summary: 'For a shop with a steady flow of orders.',
    limits: { products: 500, members: 10 },
    features: ['Up to 500 products', '10 team members', 'AI assistant', 'Priority support'],
  },
  {
    id: 'scale',
    name: 'Scale',
    price: 199,
    summary: 'For a busy shop with a bigger team.',
    limits: { products: 5000, members: 50 },
    features: ['Up to 5,000 products', '50 team members', 'AI assistant', 'Priority support'],
  },
]

export const DEFAULT_PLAN: PlanId = 'growth'

export type Invoice = { id: string; date: string; amount: number; status: 'Paid' }

/** Sample invoices. The shop moved from Starter to Growth in August. */
export const INVOICES: Invoice[] = [
  { id: 'INV-2026-011', date: '1 Nov 2026', amount: 79, status: 'Paid' },
  { id: 'INV-2026-010', date: '1 Oct 2026', amount: 79, status: 'Paid' },
  { id: 'INV-2026-009', date: '1 Sep 2026', amount: 79, status: 'Paid' },
  { id: 'INV-2026-008', date: '1 Aug 2026', amount: 79, status: 'Paid' },
  { id: 'INV-2026-007', date: '1 Jul 2026', amount: 29, status: 'Paid' },
  { id: 'INV-2026-006', date: '1 Jun 2026', amount: 29, status: 'Paid' },
]

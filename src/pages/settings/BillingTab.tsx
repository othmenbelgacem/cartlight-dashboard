import { Check } from 'lucide-react'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { DataTable, type Column } from '../../components/ui/DataTable'
import { useToast } from '../../components/ui/toast-context'
import { INVOICES, PLANS, type Invoice, type Plan, type PlanId } from '../../data/billing'
import { products } from '../../data/products'
import { formatCount, formatTnd } from '../../lib/format'

type MeterProps = { label: string; used: number; limit: number }

/** A bar that shows how much of a plan limit is used. It turns red when the limit is passed. */
function Meter({ label, used, limit }: MeterProps) {
  const over = used > limit
  const percent = Math.min(100, Math.round((used / limit) * 100))
  const text = `${formatCount(used)} of ${formatCount(limit)}`
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3 text-sm">
        <span className="font-medium">{label}</span>
        <span className={over ? 'text-hot' : 'text-muted'}>{text}</span>
      </div>
      <div
        role="meter"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={limit}
        aria-valuenow={used}
        aria-valuetext={text}
        className="mt-2 h-2.5 overflow-hidden rounded-full border border-line bg-raised"
      >
        <div
          className={over ? 'h-full bg-hot' : 'h-full bg-link'}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  )
}

type BillingTabProps = {
  plan: PlanId
  onChangePlan: (plan: PlanId) => void
  memberCount: number
}

export function BillingTab({ plan, onChangePlan, memberCount }: BillingTabProps) {
  const toast = useToast()
  const current = PLANS.find((option) => option.id === plan) ?? PLANS[0]
  const usage = { products: products.length, members: memberCount }

  /** Why this plan cannot be chosen right now, if there is a reason. */
  function reasonsAgainst(target: Plan): string[] {
    const reasons: string[] = []
    if (usage.products > target.limits.products) {
      reasons.push(
        `You have ${usage.products} products and ${target.name} allows ${target.limits.products}.`,
      )
    }
    if (usage.members > target.limits.members) {
      reasons.push(
        `You have ${usage.members} team members and ${target.name} allows ${target.limits.members}.`,
      )
    }
    return reasons
  }

  function choose(target: Plan) {
    onChangePlan(target.id)
    toast({
      title: `You are now on the ${target.name} plan`,
      description: 'This is a demo, so nothing was charged.',
    })
  }

  const columns: Column<Invoice>[] = [
    { id: 'id', header: 'Invoice', sortBy: (invoice) => invoice.id, cell: (invoice) => invoice.id },
    { id: 'date', header: 'Date', cell: (invoice) => invoice.date },
    {
      id: 'amount',
      header: 'Amount',
      numeric: true,
      sortBy: (invoice) => invoice.amount,
      cell: (invoice) => formatTnd(invoice.amount),
    },
    {
      id: 'status',
      header: 'Status',
      cell: (invoice) => <Badge tone="success">{invoice.status}</Badge>,
    },
    {
      id: 'download',
      header: 'Receipt',
      cell: (invoice) => (
        <Button
          variant="secondary"
          size="sm"
          aria-label={`Download invoice ${invoice.id}`}
          onClick={() =>
            toast({
              title: 'This is a demo invoice',
              description: 'Connect your billing service to download real ones.',
            })
          }
        >
          Download
        </Button>
      ),
    },
  ]

  return (
    <div className="flex flex-col gap-6">
      <Card>
        <h2 className="font-display text-xl font-bold">Your plan</h2>
        <p className="mt-1 max-w-2xl text-sm text-muted">
          You are on the {current.name} plan, {formatTnd(current.price)} a month. It renews on the
          1st of every month. Every figure here is sample data, and nothing is charged.
        </p>

        <ul className="mt-6 grid gap-4 lg:grid-cols-3">
          {PLANS.map((option) => {
            const isCurrent = option.id === plan
            const reasons = isCurrent ? [] : reasonsAgainst(option)
            const reasonId = `plan-${option.id}-reason`
            return (
              <li
                key={option.id}
                className={`flex flex-col rounded-2xl border p-5 ${
                  isCurrent ? 'border-fg bg-raised' : 'border-line bg-surface'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-bold">{option.name}</h3>
                  {isCurrent && <Badge tone="accent">Current plan</Badge>}
                </div>
                <p className="mt-1 text-sm text-muted">{option.summary}</p>
                <p className="mt-4 font-display text-2xl font-bold tabular-nums">
                  {formatTnd(option.price)}
                  <span className="font-sans text-sm font-normal text-muted"> / month</span>
                </p>
                <ul className="mt-4 flex flex-col gap-2 text-sm">
                  {option.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <Check size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-link" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-5">
                  {!isCurrent && (
                    <>
                      <Button
                        variant={option.price > current.price ? 'primary' : 'secondary'}
                        disabled={reasons.length > 0}
                        aria-describedby={reasons.length > 0 ? reasonId : undefined}
                        onClick={() => choose(option)}
                      >
                        Switch to {option.name}
                      </Button>
                      {reasons.length > 0 && (
                        <p id={reasonId} className="mt-2 text-sm text-hot">
                          {reasons.join(' ')}
                        </p>
                      )}
                    </>
                  )}
                </div>
              </li>
            )
          })}
        </ul>
      </Card>

      <Card>
        <h2 className="font-display text-xl font-bold">Usage</h2>
        <p className="mt-1 max-w-2xl text-sm text-muted">
          How much of the {current.name} plan you are using.
        </p>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <Meter label="Products" used={usage.products} limit={current.limits.products} />
          <Meter label="Team members" used={usage.members} limit={current.limits.members} />
        </div>
      </Card>

      <Card>
        <h2 className="font-display text-xl font-bold">Payment method</h2>
        <p className="mt-1 text-sm">Visa ending in 4242 (sample card)</p>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          This template never handles card details. To let people update their card, connect a
          payment service such as Stripe here.
        </p>
      </Card>

      <Card>
        <h2 className="font-display text-xl font-bold">Invoices</h2>
        <p className="mt-1 text-sm text-muted">Your last six invoices.</p>
        <div className="mt-6">
          <DataTable
            caption="Invoices"
            columns={columns}
            rows={INVOICES}
            getRowId={(invoice) => invoice.id}
            pageSize={6}
          />
        </div>
      </Card>
    </div>
  )
}

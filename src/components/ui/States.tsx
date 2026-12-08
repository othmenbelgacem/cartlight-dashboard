import type { ReactNode } from 'react'
import { TriangleAlert } from 'lucide-react'
import { cx } from '../../lib/cx'
import { Button } from './Button'

/** A grey pulsing placeholder shown while content loads. Decorative, so it is hidden from screen readers. */
export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cx(
        'animate-pulse bg-line/60',
        className?.includes('rounded') ? '' : 'rounded-xl',
        className,
      )}
    />
  )
}

type EmptyStateProps = {
  icon: ReactNode
  title: string
  description?: string
  action?: ReactNode
  /** Use 2 when the empty state sits directly under the page title, otherwise keep the default 3. */
  headingLevel?: 2 | 3
}

/** Shown when a list or table has nothing to display yet. */
export function EmptyState({
  icon,
  title,
  description,
  action,
  headingLevel = 3,
}: EmptyStateProps) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3'
  return (
    <div className="flex flex-col items-center px-6 py-10 text-center">
      <div className="rounded-full border border-line bg-raised p-3 text-muted">{icon}</div>
      <Heading className="mt-4 font-display text-lg font-bold">{title}</Heading>
      {description && <p className="mt-1 max-w-sm text-sm text-muted">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}

type ErrorStateProps = {
  title?: string
  description?: string
  /** Shows a "Try again" button that calls this. */
  onRetry?: () => void
  retryLabel?: string
  /** Extra buttons or links beside "Try again". */
  action?: ReactNode
  /** Use 2 when the error sits directly under the page title, otherwise 3. */
  headingLevel?: 2 | 3
}

/** Shown when something could not be loaded or a page broke. Screen readers announce it at once. */
export function ErrorState({
  title = 'Something went wrong',
  description = 'Check your connection and try again.',
  onRetry,
  retryLabel = 'Try again',
  action,
  headingLevel = 2,
}: ErrorStateProps) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3'
  return (
    <div role="alert" className="flex flex-col items-center px-6 py-10 text-center">
      <div className="rounded-full border border-hot p-3 text-hot">
        <TriangleAlert size={24} aria-hidden="true" />
      </div>
      <Heading className="mt-4 font-display text-lg font-bold">{title}</Heading>
      <p className="mt-1 max-w-sm text-sm text-muted">{description}</p>
      {(onRetry || action) && (
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          {onRetry && <Button onClick={onRetry}>{retryLabel}</Button>}
          {action}
        </div>
      )}
    </div>
  )
}

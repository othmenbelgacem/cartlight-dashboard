import type { ReactNode } from 'react'
import type { PageStatus } from '../../lib/usePageState'
import { ErrorState } from './States'

type PageStateProps = {
  status: PageStatus
  /** Called by the "Try again" button of the error state. */
  onRetry: () => void
  /** Grey placeholders shown while loading. */
  skeleton: ReactNode
  /** Shown when there is nothing yet. Leave it out and the content shows instead. */
  empty?: ReactNode
  errorTitle?: string
  errorDescription?: string
  /** The real content, shown when the status is ready. */
  children: ReactNode
}

/** Shows the loading, error or empty state for a status, and the content otherwise. */
export function PageState({
  status,
  onRetry,
  skeleton,
  empty,
  errorTitle,
  errorDescription,
  children,
}: PageStateProps) {
  if (status === 'loading') {
    return (
      <div role="status" aria-busy="true" aria-label="Loading">
        {skeleton}
      </div>
    )
  }
  if (status === 'error') {
    return <ErrorState title={errorTitle} description={errorDescription} onRetry={onRetry} />
  }
  if (status === 'empty' && empty) return <>{empty}</>
  return <>{children}</>
}

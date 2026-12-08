import { Component, type ErrorInfo, type ReactNode } from 'react'
import { useLocation } from 'react-router'
import { ErrorState } from './ui/States'
import { LinkButton } from './ui/LinkButton'

type ErrorBoundaryProps = {
  children: ReactNode
  /** What to show after a crash. `reset` clears the error and tries the page again. */
  fallback: (reset: () => void) => ReactNode
  /** When this value changes, the error is cleared. Pass something that changes when people navigate. */
  resetKey?: string
}

type ErrorBoundaryState = { error: Error | null; resetKey?: string }

/** Catches a crash in the page below it, so people see a message instead of a blank screen. */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { error: null, resetKey: this.props.resetKey }

  static getDerivedStateFromError(error: Error): Partial<ErrorBoundaryState> {
    return { error }
  }

  /** A new reset key means people moved to another page, so the old error no longer applies. */
  static getDerivedStateFromProps(
    props: ErrorBoundaryProps,
    state: ErrorBoundaryState,
  ): Partial<ErrorBoundaryState> | null {
    return props.resetKey !== state.resetKey ? { error: null, resetKey: props.resetKey } : null
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // This is the place to send the error to your error tracker.
    console.error(error, info.componentStack)
  }

  reset = () => this.setState({ error: null })

  render() {
    if (this.state.error) return this.props.fallback(this.reset)
    return this.props.children
  }
}

/** An error boundary for a page. Moving to another page clears the error. */
export function RouteErrorBoundary({ children }: { children: ReactNode }) {
  const { key } = useLocation()
  return (
    <ErrorBoundary
      resetKey={key}
      fallback={(reset) => (
        <ErrorState
          title="This page hit a problem"
          description="Something broke while showing it. You can try again, or go back to the overview."
          onRetry={reset}
          action={
            <LinkButton to="/" variant="secondary">
              Back to overview
            </LinkButton>
          }
        />
      )}
    >
      {children}
    </ErrorBoundary>
  )
}

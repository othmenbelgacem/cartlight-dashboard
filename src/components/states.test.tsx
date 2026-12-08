import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Link, MemoryRouter, Route, Routes } from 'react-router'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ErrorBoundary, RouteErrorBoundary } from './ErrorBoundary'
import { PageState } from './ui/PageState'
import {
  CardGridSkeleton,
  DashboardSkeleton,
  FormSkeleton,
  PageSkeleton,
  TableSkeleton,
} from './ui/PageSkeletons'
import { ErrorState } from './ui/States'

describe('ErrorState', () => {
  it('announces the problem and offers a way to try again', async () => {
    const onRetry = vi.fn()
    render(<ErrorState title="We could not load the orders" onRetry={onRetry} />)
    expect(screen.getByRole('alert')).toHaveTextContent('We could not load the orders')
    expect(
      screen.getByRole('heading', { name: 'We could not load the orders' }),
    ).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Try again' }))
    expect(onRetry).toHaveBeenCalledTimes(1)
  })

  it('uses plain default words, a custom button label and no button without a handler', () => {
    const { rerender } = render(<ErrorState />)
    expect(screen.getByRole('heading', { name: 'Something went wrong' })).toBeInTheDocument()
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
    rerender(<ErrorState onRetry={() => undefined} retryLabel="Reload page" />)
    expect(screen.getByRole('button', { name: 'Reload page' })).toBeInTheDocument()
  })
})

describe('PageState', () => {
  const props = {
    onRetry: () => undefined,
    skeleton: <p>placeholder</p>,
    empty: <p>nothing yet</p>,
  }

  it('shows the placeholder while loading and tells screen readers', () => {
    render(
      <PageState status="loading" {...props}>
        <p>the content</p>
      </PageState>,
    )
    expect(screen.getByRole('status', { name: 'Loading' })).toHaveAttribute('aria-busy', 'true')
    expect(screen.getByText('placeholder')).toBeInTheDocument()
    expect(screen.queryByText('the content')).not.toBeInTheDocument()
  })

  it('shows an error with the words you give it', async () => {
    const onRetry = vi.fn()
    render(
      <PageState status="error" {...props} onRetry={onRetry} errorTitle="Nothing loaded">
        <p>the content</p>
      </PageState>,
    )
    expect(screen.getByRole('heading', { name: 'Nothing loaded' })).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Try again' }))
    expect(onRetry).toHaveBeenCalled()
  })

  it('shows the empty state, or the content when there is no empty state to show', () => {
    const { rerender } = render(
      <PageState status="empty" {...props}>
        <p>the content</p>
      </PageState>,
    )
    expect(screen.getByText('nothing yet')).toBeInTheDocument()
    rerender(
      <PageState status="empty" onRetry={() => undefined} skeleton={null}>
        <p>the content</p>
      </PageState>,
    )
    expect(screen.getByText('the content')).toBeInTheDocument()
  })

  it('shows the content when ready', () => {
    render(
      <PageState status="ready" {...props}>
        <p>the content</p>
      </PageState>,
    )
    expect(screen.getByText('the content')).toBeInTheDocument()
  })
})

describe('skeletons', () => {
  it('are decoration only: nothing for a screen reader to read or tab to', () => {
    const { container } = render(
      <>
        <TableSkeleton />
        <CardGridSkeleton />
        <DashboardSkeleton />
        <FormSkeleton />
        <PageSkeleton />
      </>,
    )
    expect(container.textContent).toBe('')
    expect(container.querySelectorAll('button, a, input')).toHaveLength(0)
    const shapes = container.querySelectorAll('[aria-hidden="true"]')
    expect(shapes.length).toBeGreaterThan(20)
  })

  it('draws the number of rows and cards you ask for', () => {
    const { container, rerender } = render(<TableSkeleton rows={3} />)
    expect(container.querySelectorAll('.last\\:border-b-0')).toHaveLength(3)
    rerender(<CardGridSkeleton count={4} />)
    expect(container.querySelectorAll('li')).toHaveLength(4)
  })
})

describe('error boundaries', () => {
  let broken = true

  function Flaky() {
    if (broken) throw new Error('It broke')
    return <p>All good</p>
  }

  beforeEach(() => {
    broken = true
    vi.spyOn(console, 'error').mockImplementation(() => undefined)
  })
  afterEach(() => vi.restoreAllMocks())

  it('shows the fallback instead of a blank screen, and lets you try again', async () => {
    render(
      <ErrorBoundary
        fallback={(reset) => (
          <>
            <p>Fallback shown</p>
            <button onClick={reset}>Retry now</button>
          </>
        )}
      >
        <Flaky />
      </ErrorBoundary>,
    )
    expect(screen.getByText('Fallback shown')).toBeInTheDocument()
    broken = false
    await userEvent.click(screen.getByRole('button', { name: 'Retry now' }))
    expect(screen.getByText('All good')).toBeInTheDocument()
  })

  it('clears the error when the reset key changes', () => {
    const fallback = () => <p>Fallback shown</p>
    const { rerender } = render(
      <ErrorBoundary resetKey="a" fallback={fallback}>
        <Flaky />
      </ErrorBoundary>,
    )
    expect(screen.getByText('Fallback shown')).toBeInTheDocument()
    broken = false
    rerender(
      <ErrorBoundary resetKey="a" fallback={fallback}>
        <Flaky />
      </ErrorBoundary>,
    )
    expect(screen.getByText('Fallback shown')).toBeInTheDocument()
    rerender(
      <ErrorBoundary resetKey="b" fallback={fallback}>
        <Flaky />
      </ErrorBoundary>,
    )
    expect(screen.getByText('All good')).toBeInTheDocument()
  })

  it('catches a broken page, offers a way home, and recovers when you go elsewhere', async () => {
    render(
      <MemoryRouter initialEntries={['/broken']}>
        <Link to="/fine">Go to a good page</Link>
        <RouteErrorBoundary>
          <Routes>
            <Route path="/broken" element={<Flaky />} />
            <Route path="/fine" element={<p>A good page</p>} />
          </Routes>
        </RouteErrorBoundary>
      </MemoryRouter>,
    )
    expect(screen.getByRole('alert')).toHaveTextContent('This page hit a problem')
    expect(screen.getByRole('link', { name: 'Back to overview' })).toHaveAttribute('href', '/')
    await userEvent.click(screen.getByRole('link', { name: 'Go to a good page' }))
    expect(screen.getByText('A good page')).toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })
})

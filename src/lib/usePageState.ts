import { useSearchParams } from 'react-router'

export type PageStatus = 'loading' | 'error' | 'empty' | 'ready'

const PREVIEWABLE: readonly PageStatus[] = ['loading', 'error', 'empty']

/**
 * Says whether a page should show its content or one of its other states.
 *
 * In this demo the data is built in, so a page is always ready. To see the other states, add
 * `?state=loading`, `?state=error` or `?state=empty` to the address, for example `/orders?state=error`.
 *
 * To use real data, replace the body of this hook with your own loading, for example the status
 * from your data library. Every page already shows the right state for each status.
 */
export function usePageState(): { status: PageStatus; retry: () => void } {
  const [params, setParams] = useSearchParams()
  const asked = params.get('state') as PageStatus | null
  const status: PageStatus = asked && PREVIEWABLE.includes(asked) ? asked : 'ready'

  function retry() {
    const next = new URLSearchParams(params)
    next.delete('state')
    setParams(next, { replace: true })
  }

  return { status, retry }
}

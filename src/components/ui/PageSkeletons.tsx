import { Skeleton } from './States'

/** Grey placeholders in the shape of a table. Use them while the rows load. */
export function TableSkeleton({ rows = 6 }: { rows?: number }) {
  return (
    <div className="rounded-2xl border border-line">
      <div className="flex gap-6 border-b border-line p-4">
        <Skeleton className="h-4 w-1/6" />
        <Skeleton className="h-4 w-1/5" />
        <Skeleton className="h-4 w-1/6" />
      </div>
      {Array.from({ length: rows }, (_, row) => (
        <div key={row} className="flex items-center gap-4 border-b border-line p-4 last:border-b-0">
          <Skeleton className="size-9 shrink-0 rounded-full" />
          <Skeleton className="h-4 w-1/4" />
          <Skeleton className="hidden h-4 w-1/6 sm:block" />
          <Skeleton className="ms-auto h-4 w-1/6" />
        </div>
      ))}
    </div>
  )
}

/** Grey placeholders in the shape of a grid of cards, such as the product grid. */
export function CardGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: count }, (_, card) => (
        <li key={card} className="rounded-2xl border border-line p-3">
          <Skeleton className="h-36 w-full" />
          <Skeleton className="mt-4 h-4 w-2/3" />
          <Skeleton className="mt-2 h-3 w-1/3" />
        </li>
      ))}
    </ul>
  )
}

/** Grey placeholders in the shape of a dashboard: one wide card, four small ones and two charts. */
export function DashboardSkeleton() {
  return (
    <div className="grid gap-4">
      <Skeleton className="h-56 w-full rounded-3xl" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[0, 1, 2, 3].map((tile) => (
          <Skeleton key={tile} className="h-36 w-full rounded-3xl" />
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
        <Skeleton className="h-80 w-full rounded-3xl" />
        <Skeleton className="h-80 w-full rounded-3xl" />
      </div>
    </div>
  )
}

/** Grey placeholders in the shape of a form with four fields. */
export function FormSkeleton() {
  return (
    <div className="rounded-3xl border border-line p-6">
      <Skeleton className="h-6 w-40" />
      <Skeleton className="mt-2 h-4 w-72 max-w-full" />
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {[0, 1, 2, 3].map((field) => (
          <div key={field}>
            <Skeleton className="h-3 w-24" />
            <Skeleton className="mt-2 h-10 w-full" />
          </div>
        ))}
      </div>
    </div>
  )
}

/** What shows while a whole page is still loading: a title, a line of text and a dashboard. */
export function PageSkeleton() {
  return (
    <div>
      <Skeleton className="h-10 w-56" />
      <Skeleton className="mt-3 h-4 w-80 max-w-full" />
      <div className="mt-8">
        <DashboardSkeleton />
      </div>
    </div>
  )
}

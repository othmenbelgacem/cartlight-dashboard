import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { DEMO_PAGES } from '../layout/nav'

export default function Pages() {
  return (
    <section>
      <h1 className="font-display text-4xl font-bold tracking-tight">Auth & status pages</h1>
      <p className="mt-2 max-w-xl text-muted">
        Sign-in, account and error pages. They have no sidebar, so open them from here.
      </p>

      <ul className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {DEMO_PAGES.map(({ path, label, description }) => (
          <li key={path}>
            <Link
              to={path}
              className="flex h-full flex-col rounded-tile border border-line bg-surface p-5 transition-colors hover:bg-raised"
            >
              <span className="font-display text-xl font-bold">{label}</span>
              <span className="mt-1 text-sm text-muted">{description}</span>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-link">
                Open page
                <ArrowRight size={16} className="rtl:-scale-x-100" aria-hidden="true" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

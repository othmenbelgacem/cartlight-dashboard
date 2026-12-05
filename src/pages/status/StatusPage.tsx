import type { ReactNode } from 'react'

type StatusPageProps = {
  /** The big number or word, for example "404". It is decoration, the title says the same in words. */
  code: string
  title: string
  description: string
  /** Something extra between the text and the buttons, such as a countdown. */
  detail?: ReactNode
  /** The buttons or links. */
  children?: ReactNode
}

/** One layout for the pages that say something went wrong or the shop is closed for a while. */
export function StatusPage({ code, title, description, detail, children }: StatusPageProps) {
  return (
    <section className="text-center">
      <p aria-hidden="true" className="font-display text-8xl font-bold tracking-tight text-link">
        {code}
      </p>
      <h1 className="mt-2 font-display text-3xl font-bold tracking-tight">{title}</h1>
      <p className="mx-auto mt-3 max-w-sm text-muted">{description}</p>
      {detail && <div className="mx-auto mt-6 max-w-sm">{detail}</div>}
      {children && (
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">{children}</div>
      )}
    </section>
  )
}

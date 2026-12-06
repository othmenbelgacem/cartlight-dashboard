import type { ReactNode } from 'react'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'

type SettingsCardProps = { title: string; description: string; children: ReactNode }

/** A card with a title and a short explanation above the controls. */
export function SettingsCard({ title, description, children }: SettingsCardProps) {
  return (
    <Card>
      <h2 className="font-display text-xl font-bold">{title}</h2>
      <p className="mt-1 max-w-2xl text-sm text-muted">{description}</p>
      <div className="mt-6">{children}</div>
    </Card>
  )
}

type SettingsFooterProps = { dirty: boolean; onReset: () => void }

/** The bottom of a settings form: whether anything changed, plus Reset and Save. */
export function SettingsFooter({ dirty, onReset }: SettingsFooterProps) {
  return (
    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
      <p role="status" className="text-sm text-muted">
        {dirty ? 'You have unsaved changes.' : 'All changes saved.'}
      </p>
      <div className="flex gap-3">
        <Button variant="secondary" disabled={!dirty} onClick={onReset}>
          Reset
        </Button>
        <Button type="submit" disabled={!dirty}>
          Save changes
        </Button>
      </div>
    </div>
  )
}

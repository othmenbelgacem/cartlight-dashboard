import type { ReactNode } from 'react'
import { Check } from 'lucide-react'

type ChoiceCardProps = {
  /** All the cards in one group share a name, so arrow keys move between them. */
  name: string
  value: string
  checked: boolean
  onChange: () => void
  title: string
  description?: string
  /** A small picture or colour shown before the title. */
  visual?: ReactNode
}

/** A big, tappable radio button. The chosen one has a thick border and a tick, not only a colour. */
export function ChoiceCard({
  name,
  value,
  checked,
  onChange,
  title,
  description,
  visual,
}: ChoiceCardProps) {
  return (
    <label className="relative block cursor-pointer">
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
        className="peer sr-only"
      />
      <span className="flex h-full flex-col gap-1 rounded-2xl border-2 border-line bg-surface p-4 transition-colors peer-checked:border-fg peer-checked:bg-raised peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-link">
        <span className="flex items-center gap-2 text-sm font-medium">
          {visual}
          {title}
          {checked && <Check size={16} aria-hidden="true" className="ms-auto shrink-0" />}
        </span>
        {description && <span className="text-sm text-muted">{description}</span>}
      </span>
    </label>
  )
}

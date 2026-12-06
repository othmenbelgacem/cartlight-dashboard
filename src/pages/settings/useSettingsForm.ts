import { useState, type FormEvent } from 'react'
import { firstInvalid, focusField, type FieldErrors } from '../../auth/validate'
import { useToast } from '../../components/ui/toast-context'

type Options<Values extends object> = {
  /** The values that are saved right now. */
  saved: Values
  validate: (values: Values) => FieldErrors<Extract<keyof Values, string>>
  /** The fields in screen order, so the first mistake gets the keyboard focus. */
  order: Extract<keyof Values, string>[]
  onSave: (values: Values) => void
  /** Shown in a toast after saving, for example "Profile saved". */
  message: string
}

function tidy<Values extends object>(values: Values): Values {
  const entries = Object.entries(values).map(([key, value]) => [
    key,
    typeof value === 'string' ? value.trim() : value,
  ])
  return Object.fromEntries(entries) as Values
}

/** The draft, the mistakes and the save and reset actions that every settings form shares. */
export function useSettingsForm<Values extends object>({
  saved,
  validate,
  order,
  onSave,
  message,
}: Options<Values>) {
  const toast = useToast()
  const [draft, setDraft] = useState(saved)
  const [errors, setErrors] = useState<FieldErrors<Extract<keyof Values, string>>>({})
  const dirty = JSON.stringify(draft) !== JSON.stringify(saved)

  function set<Key extends keyof Values>(key: Key, value: Values[Key]) {
    setDraft((current) => ({ ...current, [key]: value }))
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const found = validate(draft)
    setErrors(found)
    const first = firstInvalid(found, order)
    if (first) {
      focusField(event.currentTarget, first)
      return
    }
    const clean = tidy(draft)
    setDraft(clean)
    onSave(clean)
    toast({ title: message })
  }

  function onReset() {
    setDraft(saved)
    setErrors({})
  }

  return { draft, set, errors, dirty, onSubmit, onReset }
}

/** The accent colours people can choose. Every one has a colour for each theme in themes.css. */
export const ACCENT_OPTIONS = [
  { id: 'marigold', label: 'Marigold' },
  { id: 'coral', label: 'Coral' },
  { id: 'sky', label: 'Sky' },
  { id: 'violet', label: 'Violet' },
  { id: 'rose', label: 'Rose' },
] as const

export type Accent = (typeof ACCENT_OPTIONS)[number]['id']

export const ACCENT_IDS: readonly Accent[] = ACCENT_OPTIONS.map((option) => option.id)

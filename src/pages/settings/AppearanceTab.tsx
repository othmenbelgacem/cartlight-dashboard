import type { ReactNode } from 'react'
import { useOutletContext } from 'react-router'
import { Button } from '../../components/ui/Button'
import { Switch } from '../../components/ui/Choices'
import { useToast } from '../../components/ui/toast-context'
import { THEME_META } from '../../layout/themeMeta'
import { ACCENT_OPTIONS } from '../../theme/accents'
import {
  THEMES,
  type Density,
  type Direction,
  type ThemeSettings,
} from '../../theme/useThemeSettings'
import { ChoiceCard } from './ChoiceCard'
import { SettingsCard } from './SettingsParts'

const THEME_TEXT: Record<(typeof THEMES)[number], string> = {
  light: 'Bright and clear for daytime.',
  dark: 'Easy on the eyes at night.',
  holiday: 'Wine and gold, with optional snow.',
}

const DIRECTIONS: { id: Direction; title: string; description: string }[] = [
  { id: 'ltr', title: 'Left to right', description: 'English and most languages.' },
  { id: 'rtl', title: 'Right to left', description: 'Arabic, Hebrew and Persian.' },
]

const DENSITIES: { id: Density; title: string; description: string }[] = [
  { id: 'comfortable', title: 'Comfortable', description: 'More space in tables.' },
  { id: 'compact', title: 'Compact', description: 'Shorter table rows, more on screen.' },
]

function Group({ legend, children }: { legend: string; children: ReactNode }) {
  return (
    <fieldset className="mt-8 first:mt-0">
      <legend className="font-medium">{legend}</legend>
      {children}
    </fieldset>
  )
}

/** Changes here apply at once. They are the same settings as the switches in the top bar. */
export function AppearanceTab() {
  const settings = useOutletContext<ThemeSettings>()
  const toast = useToast()
  const holiday = settings.theme === 'holiday'

  return (
    <SettingsCard
      title="Appearance"
      description="Choose how Cartlight looks. Changes apply straight away and are remembered in this browser."
    >
      <Group legend="Theme">
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {THEMES.map((name) => {
            const { label, Icon } = THEME_META[name]
            return (
              <ChoiceCard
                key={name}
                name="theme"
                value={name}
                checked={settings.theme === name}
                onChange={() => settings.setTheme(name)}
                title={label}
                description={THEME_TEXT[name]}
                visual={<Icon size={18} aria-hidden="true" />}
              />
            )
          })}
        </div>
        <div className="mt-4">
          <Switch
            label="Falling snow"
            checked={settings.snow}
            disabled={!holiday}
            onChange={(event) => settings.setSnow(event.target.checked)}
          />
          <p className="mt-1.5 text-sm text-muted">
            {holiday ? 'Snow falls while you work.' : 'Snow falls in the holiday theme only.'}
          </p>
        </div>
      </Group>

      <Group legend="Accent colour">
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-5">
          {ACCENT_OPTIONS.map(({ id, label }) => (
            <ChoiceCard
              key={id}
              name="accent"
              value={id}
              checked={settings.accent === id}
              onChange={() => settings.setAccent(id)}
              title={label}
              visual={
                <span
                  aria-hidden="true"
                  className="size-5 shrink-0 rounded-full border border-line"
                  style={{ backgroundColor: `var(--accent-${id})` }}
                />
              }
            />
          ))}
        </div>
      </Group>

      <Group legend="Text direction">
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {DIRECTIONS.map(({ id, title, description }) => (
            <ChoiceCard
              key={id}
              name="direction"
              value={id}
              checked={settings.dir === id}
              onChange={() => settings.setDir(id)}
              title={title}
              description={description}
            />
          ))}
        </div>
      </Group>

      <Group legend="Table density">
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {DENSITIES.map(({ id, title, description }) => (
            <ChoiceCard
              key={id}
              name="density"
              value={id}
              checked={settings.density === id}
              onChange={() => settings.setDensity(id)}
              title={title}
              description={description}
            />
          ))}
        </div>
      </Group>

      <div className="mt-8 flex justify-end border-t border-line pt-4">
        <Button
          variant="secondary"
          onClick={() => {
            settings.reset()
            toast({ title: 'Appearance reset' })
          }}
        >
          Reset appearance
        </Button>
      </div>
    </SettingsCard>
  )
}

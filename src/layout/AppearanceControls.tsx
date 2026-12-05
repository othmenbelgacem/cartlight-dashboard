import { Languages, Moon, Snowflake, Sun, type LucideIcon } from 'lucide-react'
import { THEMES, type Direction, type ThemeName } from '../theme/useThemeSettings'

const THEME_META: Record<ThemeName, { label: string; Icon: LucideIcon }> = {
  light: { label: 'Light', Icon: Sun },
  dark: { label: 'Dark', Icon: Moon },
  holiday: { label: 'Holiday', Icon: Snowflake },
}

type AppearanceControlsProps = {
  theme: ThemeName
  setTheme: (theme: ThemeName) => void
  dir: Direction
  setDir: (dir: Direction) => void
}

/** The theme switch and the left-to-right / right-to-left switch, for pages that have no top bar. */
export function AppearanceControls({ theme, setTheme, dir, setDir }: AppearanceControlsProps) {
  return (
    <div className="flex items-center gap-1.5 sm:gap-2">
      <div
        role="group"
        aria-label="Theme"
        className="flex rounded-full border border-line bg-surface p-0.5"
      >
        {THEMES.map((name) => {
          const { label, Icon } = THEME_META[name]
          const active = theme === name
          return (
            <button
              key={name}
              type="button"
              aria-label={label}
              title={label}
              aria-pressed={active}
              onClick={() => setTheme(name)}
              className={`rounded-full p-2 transition-colors ${
                active ? 'bg-accent text-on-accent' : 'text-muted hover:text-fg'
              }`}
            >
              <Icon size={18} />
            </button>
          )
        })}
      </div>
      <button
        type="button"
        aria-label="Right-to-left"
        title="Right-to-left"
        aria-pressed={dir === 'rtl'}
        onClick={() => setDir(dir === 'rtl' ? 'ltr' : 'rtl')}
        className={`rounded-full border border-line p-2.5 transition-colors ${
          dir === 'rtl' ? 'bg-accent text-on-accent' : 'bg-surface text-muted hover:text-fg'
        }`}
      >
        <Languages size={18} />
      </button>
    </div>
  )
}

import { CloudSnow, Languages } from 'lucide-react'
import { THEMES, type Direction, type ThemeName } from '../theme/useThemeSettings'
import { THEME_META } from './themeMeta'

type AppearanceControlsProps = {
  theme: ThemeName
  setTheme: (theme: ThemeName) => void
  dir: Direction
  setDir: (dir: Direction) => void
  /** Pass both to show the snow button. It only appears in the holiday theme. */
  snow?: boolean
  setSnow?: (snow: boolean) => void
}

/** The theme switch, the snow button and the left-to-right / right-to-left switch. */
export function AppearanceControls({
  theme,
  setTheme,
  dir,
  setDir,
  snow,
  setSnow,
}: AppearanceControlsProps) {
  return (
    <div className="flex items-center gap-1.5 sm:gap-2">
      {theme === 'holiday' && setSnow && (
        <button
          type="button"
          aria-label="Snow"
          title="Snow"
          aria-pressed={snow}
          onClick={() => setSnow(!snow)}
          className={`rounded-full border border-line p-2.5 transition-colors ${
            snow ? 'bg-accent text-on-accent' : 'bg-surface text-muted hover:text-fg'
          }`}
        >
          <CloudSnow size={18} />
        </button>
      )}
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

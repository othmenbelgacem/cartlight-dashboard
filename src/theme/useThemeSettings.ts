import { useEffect, useState } from 'react'
import { ACCENT_IDS, type Accent } from './accents'

export type ThemeName = 'light' | 'dark' | 'holiday'
export type Direction = 'ltr' | 'rtl'
export type Density = 'comfortable' | 'compact'

export const THEMES: readonly ThemeName[] = ['light', 'dark', 'holiday']
const DIRECTIONS: readonly Direction[] = ['ltr', 'rtl']
const DENSITIES: readonly Density[] = ['comfortable', 'compact']
const SWITCH_STATES = ['on', 'off'] as const

const THEME_KEY = 'cartlight.theme'
const DIR_KEY = 'cartlight.dir'
const SNOW_KEY = 'cartlight.snow'
const ACCENT_KEY = 'cartlight.accent'
const DENSITY_KEY = 'cartlight.density'

function readSaved<T extends string>(key: string, allowed: readonly T[], fallback: T): T {
  try {
    const value = localStorage.getItem(key)
    return allowed.includes(value as T) ? (value as T) : fallback
  } catch {
    return fallback
  }
}

function save(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    // Storage can be blocked (private mode). The app still works without saving.
  }
}

function systemTheme(): ThemeName {
  return window.matchMedia?.('(prefers-color-scheme: dark)')?.matches ? 'dark' : 'light'
}

/**
 * Holds the look of the app: theme, text direction, snow, accent colour and table density.
 * It applies them to <html> and remembers them.
 */
export function useThemeSettings() {
  const [theme, setTheme] = useState<ThemeName>(() => readSaved(THEME_KEY, THEMES, systemTheme()))
  const [dir, setDir] = useState<Direction>(() => readSaved(DIR_KEY, DIRECTIONS, 'ltr'))
  const [snow, setSnow] = useState<boolean>(
    () => readSaved(SNOW_KEY, SWITCH_STATES, 'off') === 'on',
  )
  const [accent, setAccent] = useState<Accent>(() => readSaved(ACCENT_KEY, ACCENT_IDS, 'marigold'))
  const [density, setDensity] = useState<Density>(() =>
    readSaved(DENSITY_KEY, DENSITIES, 'comfortable'),
  )

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    save(THEME_KEY, theme)
  }, [theme])

  useEffect(() => {
    document.documentElement.dir = dir
    document.documentElement.lang = dir === 'rtl' ? 'ar' : 'en'
    save(DIR_KEY, dir)
  }, [dir])

  useEffect(() => {
    save(SNOW_KEY, snow ? 'on' : 'off')
  }, [snow])

  useEffect(() => {
    document.documentElement.dataset.accent = accent
    save(ACCENT_KEY, accent)
  }, [accent])

  useEffect(() => {
    document.documentElement.dataset.density = density
    save(DENSITY_KEY, density)
  }, [density])

  /** Back to the starting look: the system theme, left-to-right, no snow, marigold, comfortable. */
  function reset() {
    setTheme(systemTheme())
    setDir('ltr')
    setSnow(false)
    setAccent('marigold')
    setDensity('comfortable')
  }

  return {
    theme,
    setTheme,
    dir,
    setDir,
    snow,
    setSnow,
    accent,
    setAccent,
    density,
    setDensity,
    reset,
  }
}

/** Everything useThemeSettings returns. The shell passes it down to the Settings page. */
export type ThemeSettings = ReturnType<typeof useThemeSettings>

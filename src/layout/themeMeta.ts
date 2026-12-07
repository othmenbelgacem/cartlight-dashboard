import { Moon, Snowflake, Sun, type LucideIcon } from 'lucide-react'
import type { ThemeName } from '../theme/useThemeSettings'

/** The name and icon shown for each theme, in the switches and in the command palette. */
export const THEME_META: Record<ThemeName, { label: string; Icon: LucideIcon }> = {
  light: { label: 'Light', Icon: Sun },
  dark: { label: 'Dark', Icon: Moon },
  holiday: { label: 'Holiday', Icon: Snowflake },
}

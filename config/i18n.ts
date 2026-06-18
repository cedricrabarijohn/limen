import { limenConfig } from '../limen.config'

/** Single source of truth for i18n on both the front-end and Payload sides. */
export const i18n = {
  locales: limenConfig.locales,
  defaultLocale: limenConfig.fallbackLocale,
} as const

export type Locale = (typeof limenConfig.locales)[number]

/**
 * Limen — modular core.
 * A project enables ONLY what it needs here → this is the file the future
 * "custom project generator" (the goal) reads to emit nothing but the useful.
 */

export type BrickName = 'auth' | 'media' | 'mailing' | 'payments' | 'blog' | 'search'

export interface SiteConfig {
  id: string
  domain: string
  defaultLocale: string
  theme: string
}

export interface LimenConfig {
  /** Sites served by this instance (multi-site / multi-tenant). */
  sites: SiteConfig[]
  /** Supported languages (i18n). */
  locales: string[]
  fallbackLocale: string
  /** Available themes (white-label). */
  themes: string[]
  /** Bricks enabled for this project (modularity / anti lock-in). */
  bricks: BrickName[]
}

export const limenConfig: LimenConfig = {
  sites: [
    { id: 'main', domain: 'localhost:3000', defaultLocale: 'fr', theme: 'default' },
  ],
  locales: ['fr', 'en'],
  fallbackLocale: 'fr',
  themes: ['default', 'dark'],
  bricks: ['auth', 'media'], // ← enable only what's useful
}

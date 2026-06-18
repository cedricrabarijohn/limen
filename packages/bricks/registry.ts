import type { BrickName } from '../../limen.config'

/**
 * Brick contract: self-contained, toggleable, and behind a stable interface
 * → the implementation can be SWAPPED (anti lock-in) without touching the project.
 */
export interface Brick {
  name: BrickName
  /** Payload collections exposed by the brick (i18n-ready). */
  collections?: unknown[]
  /** Registration hook (routes, handlers, front-end components). */
  register?: () => void
}

/** Each brick is loaded on demand → only the enabled ones enter the bundle. */
const registry: Partial<Record<BrickName, () => Promise<{ default: Brick }>>> = {
  auth: () => import('./auth'),
  // media:    () => import('./media'),     ← examples: added project by project,
  // mailing:  () => import('./mailing'),      then promoted into the core (capitalization).
}

/** Loads only the bricks listed in limen.config.ts. */
export async function loadBricks(enabled: BrickName[]): Promise<Brick[]> {
  const loaders = enabled.map((name) => {
    const loader = registry[name]
    // Brick enabled in limen.config but not (yet) implemented → say it loudly.
    if (!loader) console.warn(`[bricks] "${name}" is enabled but has no implementation in the registry — skipped.`)
    return loader
  })
  const present = loaders.filter((l): l is () => Promise<{ default: Brick }> => Boolean(l))
  const mods = await Promise.all(present.map((load) => load()))
  return mods.map((m) => m.default)
}

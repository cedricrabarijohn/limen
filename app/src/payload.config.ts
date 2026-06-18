import { buildConfig } from 'payload'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import type { CollectionConfig } from 'payload'

import { limenConfig } from '../../limen.config'
import { loadBricks } from 'bricks/registry'

/**
 * Payload config — driven by limen.config.ts.
 *
 * - Native i18n: locales/fallback come from the Limen config.
 * - Collections: provided ONLY by the enabled bricks (modularity).
 *   You can add/remove a brick without touching this file.
 *
 * Note: top-level await loads the bricks on demand — the Payload config runs
 * on the Node (server) side, where it is supported.
 */
const bricks = await loadBricks(limenConfig.bricks)
const collections = bricks.flatMap((b) => (b.collections ?? []) as CollectionConfig[])

export const localization = {
  locales: limenConfig.locales,
  defaultLocale: limenConfig.fallbackLocale,
  fallback: true,
}

export default buildConfig({
  secret: process.env.PAYLOAD_SECRET || '',
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URI || '' },
  }),
  editor: lexicalEditor(),
  localization,
  collections,
  // The very first user created via /admin becomes an administrator (Payload flow).
  admin: {
    user: 'users',
  },
})

export { loadBricks }

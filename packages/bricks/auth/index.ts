import type { CollectionConfig } from 'payload'
import type { Brick } from '../registry'

/**
 * Auth brick.
 * The Users collection sits behind the `Brick` contract → we can change the
 * auth strategy/provider without impacting the rest of the project (anti lock-in).
 */
const Users: CollectionConfig = {
  slug: 'users',
  auth: true, // enables email + password + sessions; the first user created becomes admin
  admin: { useAsTitle: 'email' },
  fields: [
    // Example localized field: demonstrates native i18n right at the auth layer.
    { name: 'displayName', type: 'text', localized: true },
  ],
}

const auth: Brick = {
  name: 'auth',
  collections: [Users],
  register() {
    /* additional auth routes / handlers if needed */
  },
}

export default auth

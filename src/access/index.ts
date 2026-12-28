import type { Access, FieldAccess, Where } from 'payload'

type Role = 'admin' | 'editor'
const roleOf = (user: unknown): Role | undefined =>
  (user as { role?: Role } | null | undefined)?.role

export const isLoggedIn: Access = ({ req: { user } }) => Boolean(user)

export const isAdmin: Access = ({ req: { user } }) => roleOf(user) === 'admin'

export const isAdminField: FieldAccess = ({ req: { user } }) => roleOf(user) === 'admin'

/** Public visitors only see published documents; signed-in editors see drafts too. */
export const publishedOrLoggedIn: Access = ({ req: { user } }) => {
  if (user) return true
  return {
    and: [
      { _status: { equals: 'published' } },
      { archived: { not_equals: true } },
      { deletedAt: { exists: false } },
    ],
  } as Where
}

export const anyone: Access = () => true

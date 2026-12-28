import { APIError, type CollectionConfig } from 'payload'
import { isAdmin, isAdminField } from '@/access'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Staff account', plural: 'Staff accounts' },
  admin: { useAsTitle: 'email', group: 'Navigation & Settings', defaultColumns: ['name', 'email', 'role'] },
  auth: {
    tokenExpiration: 60 * 60 * 8, // 8 hours
    maxLoginAttempts: 5,
    lockTime: 15 * 60 * 1000,
    useSessions: true,
    cookies: { sameSite: 'Lax', secure: process.env.NODE_ENV === 'production' },
    forgotPassword: { expiration: 30 * 60 * 1000, minRequestInterval: 60 * 1000 },
  },
  access: {
    // Signed-in editors can see the team list; only admins can add or remove people.
    read: ({ req: { user } }) =>
      user?.role === 'admin' ? true : user ? { id: { equals: user.id } } : false,
    create: isAdmin,
    delete: isAdmin,
    update: ({ req: { user }, id }) =>
      (user as { role?: string } | null)?.role === 'admin' || (user ? user.id === id : false),
  },
  hooks: {
    beforeOperation: [
      ({ args, operation }) => {
        if (operation === 'forgotPassword' && !process.env.SMTP_HOST)
          throw new APIError(
            'Password recovery email is not configured. Ask the owner to configure SMTP.',
            503,
          )
        if (operation === 'resetPassword' && 'data' in args) {
          const password = args.data?.password
          if (typeof password !== 'string' || password.length < 14 || password.length > 128)
            throw new APIError('Use a password between 14 and 128 characters.', 400)
        }
        return args
      },
    ],
    beforeValidate: [
      ({ data }) => {
        if (data?.password && (data.password.length < 14 || data.password.length > 128)) {
          throw new APIError('Use a password between 14 and 128 characters.', 400)
        }
        return data
      },
    ],
    beforeChange: [
      async ({ data, operation, req, originalDoc }) => {
        if (operation === 'create') {
          const { totalDocs } = await req.payload.count({ collection: 'users', req })
          if (totalDocs === 0) {
            if (!req.context.bootstrapOwner)
              throw new APIError('Run npm run setup:owner on the server to create the owner.', 403)
            data.role = 'admin'
          } else if (req.user?.role !== 'admin') {
            throw new APIError('Only the owner can create staff accounts.', 403)
          }
        }
        if (
          operation === 'update' &&
          req.user?.role !== 'admin' &&
          data.role &&
          data.role !== 'editor'
        ) {
          throw new APIError('Only the owner can change roles.', 403)
        }
        if (operation === 'update' && data.role === 'editor') {
          const owners = await req.payload.count({
            collection: 'users',
            where: { role: { equals: 'admin' } },
            req,
          })
          if (owners.totalDocs <= 1 && originalDoc?.role === 'admin')
            throw new APIError('Keep at least one owner.', 400)
        }
        return data
      },
    ],
    beforeDelete: [
      async ({ id, req }) => {
        const account = await req.payload.findByID({ collection: 'users', id, req })
        if (account.role === 'admin') {
          const owners = await req.payload.count({
            collection: 'users',
            where: { role: { equals: 'admin' } },
            req,
          })
          if (owners.totalDocs <= 1) throw new APIError('The last owner cannot be deleted.', 400)
        }
      },
    ],
  },
  fields: [
    { name: 'name', type: 'text' },
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'editor',
      saveToJWT: true,
      access: { update: isAdminField },
      options: [
        { label: 'Owner (staff, settings and all content)', value: 'admin' },
        { label: 'Editor (can edit content)', value: 'editor' },
      ],
    },
  ],
}

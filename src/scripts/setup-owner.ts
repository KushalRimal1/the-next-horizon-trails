import { getPayload } from 'payload'
import config from '@payload-config'

const payload = await getPayload({ config })
try {
  const existing = await payload.count({ collection: 'users' })
  if (existing.totalDocs)
    throw new Error('Setup is closed: a staff account already exists. Use password recovery.')
  const email = process.env.OWNER_EMAIL?.trim()
  const password = process.env.OWNER_PASSWORD
  if (!email || !password || password.length < 14)
    throw new Error(
      'Set OWNER_EMAIL and OWNER_PASSWORD (at least 14 characters) for this command only.',
    )
  const owner = await payload.create({
    collection: 'users',
    overrideAccess: true,
    context: { bootstrapOwner: true },
    data: { email, password, name: process.env.OWNER_NAME || 'Owner', role: 'admin' },
  })
  const session = await payload.login({ collection: 'users', data: { email, password } })
  if (!session.user || session.user.id !== owner.id || session.user.role !== 'admin') {
    throw new Error('Owner was created but login verification failed.')
  }
  payload.logger.info(
    'Owner created. Remove OWNER_PASSWORD from your environment and sign in at /admin.',
  )
} finally {
  await payload.destroy()
}

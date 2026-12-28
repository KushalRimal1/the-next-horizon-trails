import { createHmac } from 'node:crypto'
import type { Payload } from 'payload'

/** Five atomic claims per ten-minute bucket. Unique DB keys work across server instances. */
export async function claimSubmission(payload: Payload, identity: string) {
  const window = Math.floor(Date.now() / 600_000)
  const hash = createHmac('sha256', process.env.PAYLOAD_SECRET!).update(identity).digest('hex')
  await payload.delete({
    collection: 'submission-limits',
    where: { expiresAt: { less_than: new Date().toISOString() } },
  })
  for (let slot = 0; slot < 5; slot++) {
    try {
      await payload.create({
        collection: 'submission-limits',
        data: {
          key: `${hash}:${window}:${slot}`,
          expiresAt: new Date((window + 1) * 600_000).toISOString(),
        },
      })
      return true
    } catch (error) {
      // Unique collisions consume slots; infrastructure errors fail closed.
      const message = String(error instanceof Error ? error.message : error)
      if (!/unique|already exists|invalid.*key/i.test(message)) throw error
    }
  }
  return false
}

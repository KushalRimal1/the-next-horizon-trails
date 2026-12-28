// Local SQLite/media snapshot. Hosted databases need their provider's backup service.
import 'dotenv/config'
import { DatabaseSync, backup } from 'node:sqlite'
import { randomBytes } from 'node:crypto'
import { mkdir, cp, writeFile, access, rm } from 'node:fs/promises'
import { execFileSync } from 'node:child_process'
import path from 'node:path'

const uri = process.env.DATABASE_URI
if (!uri?.startsWith('file:'))
  throw new Error(
    'This command supports local SQLite only. Use your hosted database provider for remote backups.',
  )
const database = path.resolve(uri.slice(5))
await access(database)
const root = path.resolve('.backups')
await mkdir(root, { recursive: true, mode: 0o700 })
if (process.platform === 'win32') {
  const identity = execFileSync('whoami', { encoding: 'utf8' }).trim()
  execFileSync(
    'icacls',
    [
      root,
      '/inheritance:r',
      '/grant:r',
      `${identity}:(OI)(CI)(F)`,
      '*S-1-5-18:(OI)(CI)(F)',
      '*S-1-5-32-544:(OI)(CI)(F)',
    ],
    { stdio: 'pipe' },
  )
}
const destination = path.join(
  root,
  `${new Date().toISOString().replaceAll(':', '-')}-${randomBytes(3).toString('hex')}`,
)
await mkdir(destination, { mode: 0o700 })
const source = new DatabaseSync(database, { readOnly: true })
try {
  await backup(source, path.join(destination, 'database.db'))
  const snapshot = new DatabaseSync(path.join(destination, 'database.db'), { readOnly: true })
  try {
    if (snapshot.prepare('PRAGMA integrity_check').get().integrity_check !== 'ok')
      throw new Error('Snapshot integrity check failed.')
    for (const table of ['users', 'treks', 'tours', 'posts']) {
      const expected = source.prepare(`SELECT COUNT(*) AS count FROM ${table}`).get().count
      const actual = snapshot.prepare(`SELECT COUNT(*) AS count FROM ${table}`).get().count
      if (actual !== expected) throw new Error(`Snapshot count mismatch: ${table}`)
    }
  } finally {
    snapshot.close()
  }
  const media = path.resolve(process.env.MEDIA_DIR || 'media')
  if (!process.env.S3_BUCKET) await cp(media, path.join(destination, 'media'), { recursive: true })
  await writeFile(
    path.join(destination, 'manifest.json'),
    JSON.stringify(
      {
        createdAt: new Date().toISOString(),
        database: 'database.db',
        media: process.env.S3_BUCKET
          ? 'Stored externally: back up the S3/R2 bucket separately.'
          : 'media',
        integrityCheck: 'ok',
        note: 'Local recovery snapshot; not encrypted or an off-host backup. Back up environment secrets separately. Stop writes during snapshots to keep media and database consistent.',
      },
      null,
      2,
    ) + '\n',
    { mode: 0o600 },
  )
  console.log(
    `Verified local backup saved to ${path.relative(process.cwd(), destination)}. Keep an encrypted off-host copy for disaster recovery.`,
  )
} catch (error) {
  await rm(destination, { recursive: true, force: true })
  throw error
} finally {
  source.close()
}

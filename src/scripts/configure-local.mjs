// Trusted CLI-only setup. Passwords are generated at runtime, never embedded in source.
import { randomBytes } from 'node:crypto'
import { existsSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { execFileSync, spawnSync } from 'node:child_process'

const root = process.cwd()
const envPath = path.join(root, '.env')
const credentialsPath = path.join(root, '.admin-credentials.local.json')
if (existsSync(envPath) || existsSync(credentialsPath)) {
  throw new Error(
    'Local configuration already exists. Refusing to overwrite settings or credentials.',
  )
}

const email = process.env.LOCAL_OWNER_EMAIL || 'owner@thenexthorizon.local'
const password = randomBytes(32).toString('base64url')
const settings = {
  NEXT_PUBLIC_SERVER_URL: 'http://localhost:3000',
  PAYLOAD_SECRET: randomBytes(48).toString('hex'),
  REVALIDATE_SECRET: randomBytes(48).toString('hex'),
  DATABASE_URI: 'file:./tnh.db',
  MEDIA_DIR: path.join(root, 'media').replaceAll('\\', '/'),
}
writeFileSync(
  envPath,
  '# Generated for this local installation. Keep private; do not commit.\n' +
    Object.entries(settings)
      .map(([key, value]) => `${key}=${JSON.stringify(value)}`)
      .join('\n') +
    '\n',
  { flag: 'wx', mode: 0o600 },
)
writeFileSync(
  credentialsPath,
  JSON.stringify(
    {
      adminUrl: `${settings.NEXT_PUBLIC_SERVER_URL}/admin`,
      email,
      password,
      createdAt: new Date().toISOString(),
      note: 'Local owner login. Store in your password manager; this file can then be removed. Configure a real email address and SMTP for email recovery.',
    },
    null,
    2,
  ) + '\n',
  { flag: 'wx', mode: 0o600 },
)

if (process.platform === 'win32') {
  const identity = execFileSync('whoami', { encoding: 'utf8' }).trim()
  for (const file of [envPath, credentialsPath]) {
    execFileSync(
      'icacls',
      [file, '/inheritance:r', '/grant:r', `${identity}:(F)`, '*S-1-5-18:(F)', '*S-1-5-32-544:(F)'],
      { stdio: 'pipe' },
    )
  }
}

const env = { ...process.env, ...settings }
function payload(...args) {
  const result = spawnSync(process.execPath, ['node_modules/payload/bin.js', ...args], {
    cwd: root,
    env,
    stdio: 'inherit',
  })
  if (result.error) throw result.error
  if (result.status !== 0)
    throw new Error(
      `Setup command failed: payload ${args.join(' ')}. Existing generated files have been retained.`,
    )
}
payload('migrate')
env.OWNER_EMAIL = email
env.OWNER_PASSWORD = password
env.OWNER_NAME = 'Owner'
payload('run', 'src/scripts/setup-owner.ts')
delete env.OWNER_PASSWORD
delete env.OWNER_EMAIL
delete env.OWNER_NAME
console.log(
  'Local database and owner configured. Credentials are in .admin-credentials.local.json; secrets are in .env. Neither password nor secrets were printed.',
)

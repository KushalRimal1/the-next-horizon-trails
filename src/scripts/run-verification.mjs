// Runs the built app and real HTTP/browser checks against a disposable DB.
import { spawn } from 'node:child_process'
import { createServer } from 'node:net'
if (
  process.env.VERIFY_CMS !== '1' ||
  !/verification[^/\\]*\.db$/.test(process.env.DATABASE_URI || '')
)
  throw new Error('Use VERIFY_CMS=1 and a dedicated verification.db database.')
const port = process.env.PORT || '3000'
const base = `http://localhost:${port}`
// Refuse to send test writes to a different app already listening on this port.
await new Promise((resolve, reject) => {
  const probe = createServer()
  probe.once('error', reject)
  probe.listen(Number(port), () => probe.close(resolve))
})
const env = {
  ...process.env,
  NEXT_PUBLIC_SERVER_URL: base,
  VERIFY_BASE_URL: base,
  VERIFY_BROWSER: '1',
}
const server = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '-p', port], {
  env,
  stdio: 'inherit',
})
try {
  let ready = false
  for (let i = 0; i < 60; i++) {
    try {
      if ((await fetch(`${base}/robots.txt`)).ok) {
        ready = true
        break
      }
    } catch {}
    await new Promise((resolve) => setTimeout(resolve, 1000))
  }
  if (!ready) throw new Error('Website failed to start.')
  const test = spawn(
    process.execPath,
    ['node_modules/payload/bin.js', 'run', 'src/scripts/verify-cms.ts'],
    { env, stdio: 'inherit' },
  )
  process.exitCode = await new Promise((resolve, reject) => {
    test.once('error', reject)
    test.once('exit', (code) => resolve(code ?? 1))
  })
} finally {
  server.kill()
}

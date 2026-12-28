// Checks the generated owner's real browser session without displaying credentials.
import 'dotenv/config'
import { readFile } from 'node:fs/promises'
import { spawn } from 'node:child_process'
import { createServer } from 'node:net'
import { chromium, expect } from '@playwright/test'

const credentials = JSON.parse(await readFile('.admin-credentials.local.json', 'utf8'))
const base = process.env.NEXT_PUBLIC_SERVER_URL
if (base !== 'http://localhost:3000')
  throw new Error('This check is limited to the configured local installation on port 3000.')
await new Promise((resolve, reject) => {
  const probe = createServer()
  probe.once('error', reject)
  probe.listen(3000, () => probe.close(resolve))
})
const server = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start'], {
  env: process.env,
  stdio: 'inherit',
})
let browser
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
  browser = await chromium.launch()
  const page = await browser.newPage()
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.goto(`${base}/admin/login`)
  await page.locator('input[name="email"]').fill(credentials.email)
  await page.locator('input[name="password"]').fill(credentials.password)
  await page.getByRole('button', { name: 'Login', exact: true }).click()
  await expect(page.getByRole('heading', { name: /Welcome back, Owner/ })).toBeVisible({
    timeout: 30_000,
  })
  await page.goto(`${base}/admin/collections/users`)
  await expect(page.locator('body')).toContainText(credentials.email)
  await page.goto(`${base}/`)
  await expect(page.getByRole('heading', { level: 1 })).not.toBeEmpty()
  await page.goto(`${base}/nepal-treks`)
  await expect(page.locator('.trip-card').first()).toBeVisible()
  await page.request.post(`${base}/api/users/logout`, { headers: { Origin: base } })
  const privateData = await page.request.get(`${base}/api/inquiries`, { headers: { Origin: base } })
  if (privateData.status() !== 403) throw new Error('Logout did not revoke access.')
  if (errors.length) throw new Error(`Browser error: ${errors.join('; ')}`)
  console.log(
    'PASS: generated owner login, dashboard, owner-only staff screen, real homepage and trip listings, and logout revocation. No passwords were printed.',
  )
} finally {
  await browser?.close()
  server.kill()
}

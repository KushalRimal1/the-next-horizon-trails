import { readFile } from 'node:fs/promises'
import assert from 'node:assert/strict'
import { chromium, expect } from '@playwright/test'

const state = JSON.parse(await readFile('.public-preview/state.json', 'utf8'))
assert.equal(state.status, 'ready')
const url = state.url
assert.match(url, /^https:\/\/[a-z0-9-]+\.trycloudflare\.com$/)
const credentials = JSON.parse(await readFile('.admin-credentials.local.json', 'utf8'))
const browser = await chromium.launch()
try {
  const context = await browser.newContext()
  const page = await context.newPage()
  await page.goto(url, { timeout: 60_000 })
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  assert((await page.locator('link[rel="canonical"]').getAttribute('href')).startsWith(url))
  const hero = page.locator('.hero-media img').first()
  await expect.poll(() => hero.evaluate((image) => image.complete && image.naturalWidth > 0), { timeout: 30_000 }).toBe(true)
  for (const file of ['/.env', '/.admin-credentials.local.json']) {
    assert.equal((await page.request.get(`${url}${file}`)).status(), 404)
  }
  assert.equal((await page.request.get(`${url}/api/inquiries`, { headers: { Origin: url } })).status(), 403)
  await page.goto(`${url}/admin/login`, { timeout: 60_000 })
  await page.locator('input[name="email"]').fill(credentials.email)
  await page.locator('input[name="password"]').fill(credentials.password)
  await page.getByRole('button', { name: 'Login', exact: true }).click()
  await expect(page.getByRole('heading', { name: /Welcome back, Owner/ })).toBeVisible({ timeout: 45_000 })
  const session = (await context.cookies()).find((cookie) => cookie.name === 'payload-token')
  assert(session?.secure && session.httpOnly)
  assert.equal((await page.request.get(`${url}/api/inquiries`, { headers: { Origin: url } })).status(), 200)
  assert.equal((await page.request.post(`${url}/api/users/logout`, { headers: { Origin: url } })).status(), 200)
  assert.equal((await page.request.get(`${url}/api/inquiries`, { headers: { Origin: url } })).status(), 403)
  console.log('PASS: public HTTPS site, images, canonical URL, protected admin login/logout, secure session cookie, and private file protection. Credentials were not printed.')
} finally { await browser.close() }

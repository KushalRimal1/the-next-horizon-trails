/** Integration checks use a dedicated disposable database, never your live content. */
import assert from 'node:assert/strict'
import { randomBytes } from 'node:crypto'
import sharp from 'sharp'
import { getPayload } from 'payload'
import config from '@payload-config'
import { claimSubmission } from '@/lib/submission-limit'
import { safeRichText } from '@/lib/safe-rich-text'
import { rt } from '@/seed/lexical'

if (
  !/verification[^/\\]*\.db$/.test(process.env.DATABASE_URI || '') ||
  process.env.VERIFY_CMS !== '1'
) {
  throw new Error(
    'Set VERIFY_CMS=1 and DATABASE_URI=file:./verification.db. This test creates disposable content.',
  )
}
const payload = await getPayload({ config })
const suffix = randomBytes(6).toString('hex')
const password = randomBytes(24).toString('base64url')
const check = (name: string) => console.log(`PASS ${name}`)
try {
  if (!(await payload.count({ collection: 'users' })).totalDocs) {
    await assert.rejects(
      payload.create({
        collection: 'users',
        overrideAccess: true,
        data: { email: `blocked-${suffix}@example.com`, password, role: 'admin' },
      }),
    )
    await payload.create({
      collection: 'users',
      context: { bootstrapOwner: true },
      data: { email: `owner-${suffix}@example.com`, password, role: 'admin' },
    })
  }
  const owner = {
    ...(await payload.find({ collection: 'users', where: { role: { equals: 'admin' } }, limit: 1 }))
      .docs[0],
    collection: 'users' as const,
  }
  await payload.update({
    collection: 'users',
    id: owner.id,
    user: owner,
    overrideAccess: false,
    data: { password },
  })
  const email = `editor-${suffix}@example.com`
  const editor = {
    ...(await payload.create({
      collection: 'users',
      user: owner,
      overrideAccess: false,
      data: { email, password, role: 'editor', name: 'Test editor' },
    })),
    collection: 'users' as const,
  }
  await assert.rejects(
    payload.create({
      collection: 'users',
      user: editor,
      overrideAccess: false,
      data: { email: `intruder-${suffix}@example.com`, password, role: 'admin' },
    }),
  )
  await payload.update({
    collection: 'users',
    id: editor.id,
    user: editor,
    overrideAccess: false,
    data: { role: 'admin' },
  })
  assert.equal((await payload.findByID({ collection: 'users', id: editor.id })).role, 'editor')
  await assert.rejects(
    payload.delete({ collection: 'users', id: owner.id, user: owner, overrideAccess: false }),
  )
  await payload.login({ collection: 'users', data: { email, password } })
  await assert.rejects(
    payload.login({ collection: 'users', data: { email, password: 'incorrect' } }),
  )
  check(
    'owner setup, login, disabled public registration, role escalation and last-owner protection',
  )
  const recoveryEmail = `recovery-${suffix}@example.com`
  await payload.create({
    collection: 'users',
    user: owner,
    overrideAccess: false,
    data: { email: recoveryEmail, password, role: 'editor' },
  })
  const smtpHost = process.env.SMTP_HOST
  process.env.SMTP_HOST = 'recovery-test.invalid' // disableEmail below: no mail or network connection
  let recoveryToken: string
  try {
    recoveryToken = await payload.forgotPassword({
      collection: 'users',
      data: { email: recoveryEmail },
      disableEmail: true,
    })
  } finally {
    if (smtpHost) process.env.SMTP_HOST = smtpHost
    else delete process.env.SMTP_HOST
  }
  assert(recoveryToken)
  await assert.rejects(
    payload.resetPassword({
      collection: 'users',
      overrideAccess: false,
      data: { token: recoveryToken, password: 'short' },
    }),
  )
  const recoveredPassword = randomBytes(24).toString('hex')
  await payload.resetPassword({
    collection: 'users',
    overrideAccess: false,
    data: { token: recoveryToken, password: recoveredPassword },
  })
  await payload.login({
    collection: 'users',
    data: { email: recoveryEmail, password: recoveredPassword },
  })
  await assert.rejects(
    payload.resetPassword({
      collection: 'users',
      overrideAccess: false,
      data: { token: recoveryToken, password },
    }),
  )
  check(
    'single-use password recovery tokens and password strength validation (email delivery requires SMTP)',
  )

  const invalid = Buffer.from(
    '<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>',
  )
  await assert.rejects(
    payload.create({
      collection: 'media',
      user: editor,
      overrideAccess: false,
      data: { alt: 'Invalid file', usageRights: 'owned' },
      file: { data: invalid, size: invalid.length, name: 'fake.jpg', mimetype: 'image/jpeg' },
    }),
  )
  const bytes = await sharp({
    create: { width: 32, height: 32, channels: 3, background: '#174c3c' },
  })
    .jpeg()
    .toBuffer()
  await assert.rejects(
    payload.create({
      collection: 'media',
      overrideAccess: false,
      data: { alt: 'Unauthorized', usageRights: 'owned' },
      file: { data: bytes, size: bytes.length, name: 'blocked.jpg', mimetype: 'image/jpeg' },
    }),
  )
  const image = await payload.create({
    collection: 'media',
    user: editor,
    overrideAccess: false,
    data: { alt: 'Integration test mountain image', usageRights: 'owned' },
    file: { data: bytes, size: bytes.length, name: `test-${suffix}.jpg`, mimetype: 'image/jpeg' },
  })
  assert.equal(image.mimeType, 'image/webp')
  check('authenticated uploads, actual image decoding, SVG rejection and WebP optimization')

  const destination = await payload.create({
    collection: 'destinations',
    user: editor,
    overrideAccess: false,
    data: {
      name: `Test destination ${suffix}`,
      slug: `destination-${suffix}`,
      country: 'Nepal',
      image: image.id,
    },
  })
  const slug = `verification-trek-${suffix}`
  const trip = await payload.create({
    collection: 'treks',
    user: editor,
    overrideAccess: false,
    draft: true,
    data: {
      title: `Verification trek ${suffix}`,
      slug,
      summary: 'A real database-backed draft for integration verification.',
      destination: destination.id,
      heroImage: image.id,
      durationDays: 16,
      pricing: {
        priceFrom: 1525,
        currency: 'USD',
        departures: [
          {
            startDate: '2027-10-31T00:00:00.000Z',
            endDate: '2027-11-15T00:00:00.000Z',
            status: 'guaranteed',
            availablePlaces: 8,
          },
        ],
      },
      _status: 'draft',
    },
  })
  const publicFind = () =>
    payload.find({
      collection: 'treks',
      where: { id: { equals: trip.id } },
      overrideAccess: false,
      depth: 0,
    })
  assert.equal((await publicFind()).totalDocs, 0)
  assert.equal(
    (
      await payload.find({
        collection: 'treks',
        where: { id: { equals: trip.id } },
        draft: true,
        overrideAccess: false,
      })
    ).totalDocs,
    0,
  )
  await assert.rejects(payload.findVersions({ collection: 'treks', overrideAccess: false }))
  assert.equal(
    (
      await payload.findByID({
        collection: 'treks',
        id: trip.id,
        draft: true,
        user: editor,
        overrideAccess: false,
      })
    ).title,
    trip.title,
  )
  await payload.update({
    collection: 'treks',
    id: trip.id,
    user: editor,
    overrideAccess: false,
    data: { _status: 'published' },
  })
  assert.equal((await publicFind()).totalDocs, 1)
  await payload.update({
    collection: 'treks',
    id: trip.id,
    draft: true,
    user: editor,
    overrideAccess: false,
    data: { title: `Private unsaved-to-public draft ${suffix}`, _status: 'draft' },
  })
  assert.equal((await publicFind()).docs[0].title, trip.title)
  const publicDraftQuery = await payload.find({
    collection: 'treks',
    where: { id: { equals: trip.id } },
    draft: true,
    overrideAccess: false,
  })
  assert(
    !publicDraftQuery.docs.some((doc) => doc.title.includes('Private unsaved-to-public draft')),
  )
  await payload.update({
    collection: 'treks',
    id: trip.id,
    user: editor,
    overrideAccess: false,
    data: { title: `Updated trek ${suffix}`, slug: `${slug}-renamed`, _status: 'published' },
  })
  assert.equal(
    (
      await payload.find({
        collection: 'redirects',
        where: { from: { equals: `/nepal-treks/${slug}` } },
      })
    ).totalDocs,
    1,
  )
  await assert.rejects(
    payload.delete({ collection: 'media', id: image.id, user: editor, overrideAccess: false }),
  )
  const copy = await payload.duplicate({
    collection: 'treks',
    id: trip.id,
    user: editor,
    overrideAccess: false,
    draft: true,
  })
  assert.notEqual(copy.slug, `${slug}-renamed`)
  assert.equal(copy._status, 'draft')
  const versions = await payload.findVersions({
    collection: 'treks',
    where: { parent: { equals: trip.id } },
    user: editor,
    overrideAccess: false,
  })
  assert(versions.totalDocs >= 2)
  const original = versions.docs.find(
    (v) => v.version.title === trip.title && v.version._status === 'published',
  )
  assert(original)
  await payload.restoreVersion({
    collection: 'treks',
    id: original.id,
    user: editor,
    overrideAccess: false,
  })
  assert.equal((await payload.findByID({ collection: 'treks', id: trip.id })).title, trip.title)
  await payload.update({
    collection: 'treks',
    id: trip.id,
    user: editor,
    overrideAccess: false,
    data: { archived: true },
  })
  assert.equal((await publicFind()).totalDocs, 0)
  await payload.update({
    collection: 'treks',
    id: trip.id,
    user: editor,
    overrideAccess: false,
    data: { archived: false, _status: 'draft' },
  })
  assert.equal((await publicFind()).totalDocs, 0)
  await payload.update({
    collection: 'treks',
    id: trip.id,
    user: editor,
    overrideAccess: false,
    data: { _status: 'published' },
  })
  await assert.rejects(
    payload.delete({ collection: 'treks', id: trip.id, user: editor, overrideAccess: false }),
  )
  await payload.update({
    collection: 'treks',
    id: trip.id,
    user: editor,
    overrideAccess: false,
    data: { deletedAt: new Date().toISOString() },
  })
  assert.equal((await publicFind()).totalDocs, 0)
  assert.equal(
    (
      await payload.find({
        collection: 'treks',
        trash: true,
        where: { id: { equals: trip.id } },
        overrideAccess: false,
      })
    ).totalDocs,
    0,
  )
  await payload.update({
    collection: 'treks',
    id: trip.id,
    trash: true,
    user: editor,
    overrideAccess: false,
    data: { deletedAt: null, _status: 'draft' },
  })
  assert.equal(
    (await payload.findByID({ collection: 'treks', id: trip.id, draft: true })).deletedAt,
    null,
  )
  check(
    'draft isolation, publishing, duplication, slug redirects, archive, unpublish, trash, restoration and revision restore',
  )

  const post = await payload.create({
    collection: 'posts',
    user: editor,
    overrideAccess: false,
    data: {
      title: `Test article ${suffix}`,
      slug: `article-${suffix}`,
      category: 'planning',
      excerpt: 'Integration verification article.',
      coverImage: image.id,
      content: rt('A safe rich-text article.') as import('@/payload-types').Post['content'],
      _status: 'published',
    },
  })
  assert.equal(
    (
      await payload.find({
        collection: 'posts',
        where: { id: { equals: post.id } },
        overrideAccess: false,
      })
    ).totalDocs,
    1,
  )
  await payload.update({
    collection: 'posts',
    id: post.id,
    user: editor,
    overrideAccess: false,
    data: { deletedAt: new Date().toISOString() },
  })
  await payload.update({
    collection: 'posts',
    id: post.id,
    trash: true,
    user: editor,
    overrideAccess: false,
    data: { deletedAt: null, _status: 'draft' },
  })
  const inquiry = await payload.create({
    collection: 'inquiries',
    data: {
      name: '=CSV formula',
      email: 'traveler@example.com',
      tripInterest: trip.title,
      status: 'new',
      privacyConsent: true,
    },
  })
  assert.equal(
    (
      await payload.findByID({
        collection: 'inquiries',
        id: inquiry.id,
        user: editor,
        overrideAccess: false,
      })
    ).status,
    'new',
  )
  await payload.update({
    collection: 'inquiries',
    id: inquiry.id,
    user: editor,
    overrideAccess: false,
    data: { status: 'replied', internalNotes: 'Private test note' },
  })
  await assert.rejects(payload.find({ collection: 'inquiries', overrideAccess: false }))
  await assert.rejects(
    payload.create({
      collection: 'inquiries',
      overrideAccess: false,
      data: { name: 'Bypass', email: 'bypass@example.com' },
    }),
  )
  await assert.rejects(payload.findGlobal({ slug: 'homepage', draft: true, overrideAccess: false }))
  await assert.rejects(
    payload.updateGlobal({
      slug: 'site-settings',
      overrideAccess: false,
      user: editor,
      data: { companyName: 'Unauthorized' },
    }),
  )
  for (let i = 0; i < 5; i++) assert.equal(await claimSubmission(payload, suffix), true)
  assert.equal(await claimSubmission(payload, suffix), false)
  const unsafe = safeRichText({ fields: { url: 'javascript:alert(1)' } }) as {
    fields: { url: string }
  }
  assert.equal(unsafe.fields.url, '#')
  check(
    'blog lifecycle, private enquiries/notes, draft global protection, shared spam limits and safe rich text',
  )

  const base = process.env.VERIFY_BASE_URL
  if (base) {
    const login = await fetch(`${base}/api/users/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })
    assert.equal(login.status, 200)
    const cookie = login.headers.get('set-cookie')?.split(';')[0]
    assert(cookie)
    assert.match(login.headers.get('set-cookie') || '', /httponly/i)
    const api = async (path: string, method = 'GET', data?: unknown, authenticated = true) =>
      fetch(`${base}${path}`, {
        method,
        redirect: 'manual',
        headers: {
          'Content-Type': 'application/json',
          ...(authenticated ? { Cookie: cookie, Origin: base } : {}),
        },
        body: data ? JSON.stringify(data) : undefined,
      })
    assert.equal((await api('/api/inquiries', 'GET', undefined, false)).status, 403)
    assert.equal(
      (await api(`/api/treks/${trip.id}`, 'PATCH', { title: 'Attack' }, false)).status,
      403,
    )
    assert.equal((await api('/next/preview?path=%2F', 'GET', undefined, false)).status, 401)
    assert.equal(
      (await api('/api/globals/homepage?draft=true', 'GET', undefined, false)).status,
      401,
    )
    assert.equal((await api(`/nepal-treks/${slug}`, 'GET', undefined, false)).status, 404)
    const preview = await api(`/next/preview?path=${encodeURIComponent(`/nepal-treks/${slug}`)}`)
    assert.equal(preview.status, 307)
    const previewCookie = preview.headers.get('set-cookie')?.split(';')[0]
    assert(previewCookie)
    const privatePreview = await fetch(`${base}/nepal-treks/${slug}`, {
      headers: { Cookie: `${cookie}; ${previewCookie}`, Origin: base },
    })
    assert.equal(privatePreview.status, 200)
    const previewHtml = await privatePreview.text()
    assert(previewHtml.includes(trip.title), 'Protected preview must show the draft trip')
    assert(previewHtml.includes('noindex'), 'Protected preview must be excluded from indexing')
    const publishedPost = await api(`/api/posts/${post.id}`, 'PATCH', { _status: 'published' })
    assert.equal(publishedPost.status, 200)
    assert(
      (await (await api(`/travel-guide/${post.slug}`, 'GET', undefined, false)).text()).includes(
        post.title,
      ),
    )
    assert(
      (await (await api('/travel-guide', 'GET', undefined, false)).text()).includes(post.title),
    )
    const published = await api(`/api/treks/${trip.id}`, 'PATCH', { _status: 'published', slug })
    assert.equal(published.status, 200, await published.text())
    const page = await api(`/nepal-treks/${slug}`, 'GET', undefined, false)
    assert.equal(page.status, 200)
    const html = await page.text()
    assert(
      html.includes(trip.title) && html.includes('Cost and Date') && html.includes('Guaranteed'),
    )
    assert.equal(
      (
        await api('/api/globals/homepage', 'POST', {
          hero: { heading: `Editable homepage ${suffix}`, image: image.id },
          sectionOrder: [{ section: 'contact', visible: false }],
          _status: 'published',
        })
      ).status,
      200,
    )
    const homeHtml = await (await api('/', 'GET', undefined, false)).text()
    assert(homeHtml.includes(`Editable homepage ${suffix}`) && homeHtml.includes(trip.title))
    assert.equal(
      (
        await api('/api/globals/about-page', 'POST', {
          heading: 'Our team',
          mission: `Mission ${suffix}`,
          _status: 'published',
        })
      ).status,
      200,
    )
    assert(
      (await (await api('/about', 'GET', undefined, false)).text()).includes(`Mission ${suffix}`),
    )
    const ownerLogin = await api(
      '/api/users/login',
      'POST',
      { email: owner.email, password },
      false,
    )
    assert.equal(ownerLogin.status, 200)
    const ownerCookie = ownerLogin.headers.get('set-cookie')?.split(';')[0]
    assert(ownerCookie)
    const settingsResponse = await fetch(`${base}/api/globals/site-settings`, {
      method: 'POST',
      headers: { Cookie: ownerCookie, Origin: base, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        companyName: 'The Next Horizon',
        contact: { email: 'contact@example.com' },
        footerText: `Footer ${suffix}`,
        footerNavigation: [{ label: 'Meet our team', href: '/about' }],
        pageSeo: [{ path: '/contact', seo: { metaTitle: `Contact SEO ${suffix}` } }],
      }),
    })
    assert.equal(settingsResponse.status, 200)
    const contactHtml = await (await api('/contact', 'GET', undefined, false)).text()
    assert(
      contactHtml.includes(`Footer ${suffix}`) &&
        contactHtml.includes('Meet our team') &&
        contactHtml.includes(`Contact SEO ${suffix}`),
    )
    if (process.env.VERIFY_BROWSER === '1') {
      const { chromium, expect } = await import('@playwright/test')
      const browser = await chromium.launch()
      try {
        const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } })
        const tab = await context.newPage()
        const errors: string[] = []
        tab.on('pageerror', (error) => errors.push(error.message))
        await tab.goto(`${base}/admin/login`)
        await tab.locator('input[name="email"]').fill(email)
        await tab.locator('input[name="password"]').fill(password)
        await tab.getByRole('button', { name: 'Login', exact: true }).click()
        await expect(tab.getByRole('heading', { name: /Welcome back/ })).toBeVisible({
          timeout: 30_000,
        })
        await tab.goto(`${base}/admin/collections/treks/${trip.id}`)
        await expect(tab.locator('input[name="title"]')).toHaveValue(trip.title)
        await tab.goto(`${base}/admin/collections/inquiries`)
        await expect(tab.getByRole('button', { name: /Export selected/ })).toBeVisible()
        await tab.goto(`${base}/admin/collections/media`)
        await expect(tab.getByRole('heading', { name: 'Images', exact: true })).toBeVisible()
        await tab.goto(`${base}/nepal-treks/${slug}#cost-and-date`)
        await expect(tab.getByRole('heading', { name: 'Cost and Date' })).toBeVisible()
        await tab.getByRole('button', { name: /Private Trip/ }).click()
        await expect(tab.getByRole('link', { name: /Request a private trip/ })).toBeVisible()
        await tab.getByRole('button', { name: /Group Joining/ }).click()
        await tab.setViewportSize({ width: 390, height: 844 })
        assert(await tab.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth))
        await tab.getByRole('link', { name: 'Request to book', exact: true }).click()
        await expect(tab.getByLabel('Preferred start date')).toHaveValue('2027-10-31')
        await tab.getByLabel('Your name', { exact: false }).fill('Browser Test Traveler')
        await tab.getByLabel('Email', { exact: false }).fill(`traveler-${suffix}@example.com`)
        await tab
          .getByLabel('Your message', { exact: false })
          .fill('Please confirm availability for our requested dates.')
        await tab.getByLabel(/I agree that/).check()
        await tab.waitForTimeout(2100)
        await tab.getByRole('button', { name: 'Send inquiry', exact: true }).click()
        await expect(tab.getByText(/We have received your inquiry/)).toBeVisible({
          timeout: 15_000,
        })
        const saved = await payload.find({
          collection: 'inquiries',
          where: { email: { equals: `traveler-${suffix}@example.com` } },
        })
        assert.equal(saved.totalDocs, 1)
        assert.equal(saved.docs[0].status, 'new')
        assert.equal(saved.docs[0].startDate?.slice(0, 10), '2027-10-31')
        assert.deepEqual(errors, [])
        check(
          'browser login/dashboard/media/inbox, responsive departure controls and public booking request form',
        )
      } finally {
        await browser.close()
      }
    }
    assert.equal(
      (await api(`/api/treks/${trip.id}`, 'PATCH', { title: `Live update ${suffix}` })).status,
      200,
    )
    assert(
      (await (await api(`/nepal-treks/${slug}`, 'GET', undefined, false)).text()).includes(
        `Live update ${suffix}`,
      ),
    )
    assert.equal(
      (await api(`/api/treks/${trip.id}`, 'PATCH', { slug: `${slug}-final` })).status,
      200,
    )
    assert.equal((await api(`/nepal-treks/${slug}`, 'GET', undefined, false)).status, 308)
    assert.equal((await api(`/api/treks/${trip.id}`, 'PATCH', { _status: 'draft' })).status, 200)
    assert.equal((await api(`/nepal-treks/${slug}-final`, 'GET', undefined, false)).status, 404)
    assert.equal((await api(`/nepal-treks/${slug}`, 'GET', undefined, false)).status, 404)
    assert(
      !(await (await api('/nepal-treks', 'GET', undefined, false)).text()).includes(
        `Live update ${suffix}`,
      ),
    )
    assert(
      !(await (await api('/sitemap.xml', 'GET', undefined, false)).text()).includes(
        `${slug}-final`,
      ),
    )
    const csv = await api('/api/inquiries/export-selected', 'POST', { ids: [inquiry.id] })
    assert.equal(csv.status, 200)
    assert((await csv.text()).includes("'=CSV formula"))
    assert.equal(
      (await api('/api/inquiries/export-selected', 'POST', { ids: [inquiry.id] }, false)).status,
      401,
    )
    assert.equal((await api('/admin')).status, 200)
    assert.equal((await api('/api/users/logout', 'POST')).status, 200)
    assert.equal((await api('/api/inquiries')).status, 403)
    assert.equal(
      (
        await fetch(`${base}/nepal-treks/${slug}-final`, {
            headers: { Cookie: `${cookie}; ${previewCookie}`, Origin: base },
        })
      ).status,
      404,
    )
    check(
      'HTTP login/session, admin dashboard, public publish/edit/redirect/unpublish, authenticated CSV and logout revocation',
    )
  }
  console.log(
    'CMS integration verification passed.' +
      (base ? '' : ' Set VERIFY_BASE_URL to also check a running website.'),
  )
} finally {
  await payload.destroy()
}

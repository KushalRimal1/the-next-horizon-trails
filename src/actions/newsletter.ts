'use server'

import { headers } from 'next/headers'
import { payloadClient } from '@/lib/data'
import { claimSubmission } from '@/lib/submission-limit'

export type NewsletterState = {
  status: 'idle' | 'success' | 'error'
  message?: string
  fieldErrors?: Partial<Record<'email' | 'consent', string>>
  values?: { email?: string }
}

const str = (fd: FormData, key: string, max = 200) =>
  String(fd.get(key) ?? '')
    .trim()
    .slice(0, max)

export async function subscribeToNewsletter(
  _prev: NewsletterState,
  fd: FormData,
): Promise<NewsletterState> {
  const email = str(fd, 'email', 200).toLowerCase()
  const consent = Boolean(fd.get('consent'))
  const values = { email }
  const fieldErrors: NewsletterState['fieldErrors'] = {}

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))
    fieldErrors.email = 'Please enter a valid email address.'
  if (!consent) fieldErrors.consent = 'Please agree to receive occasional emails.'
  if (Object.keys(fieldErrors).length)
    return { status: 'error', message: 'Please check the highlighted field.', fieldErrors, values }

  // Honeypot + short-submission guard, matching the inquiry form.
  if (str(fd, 'website')) return { status: 'success', message: 'Thank you for subscribing.' }
  const startedAt = Number(fd.get('startedAt') || 0)
  if (startedAt && Date.now() - startedAt < 1500)
    return { status: 'error', message: 'Please try again in a moment.', values }

  const h = await headers()
  const ip =
    (h.get('x-forwarded-for') || '').split(',')[0].trim() || h.get('x-real-ip') || 'unknown'

  try {
    const payload = await payloadClient()
    if (
      !(await claimSubmission(payload, `newsletter:${email}`)) ||
      (ip !== 'unknown' && !(await claimSubmission(payload, `newsletter-ip:${ip}`)))
    ) {
      return {
        status: 'error',
        message: 'Too many sign-ups from this address. Please try again later.',
        values,
      }
    }

    const existing = await payload.find({
      collection: 'subscribers',
      where: { email: { equals: email } },
      limit: 1,
      depth: 0,
      overrideAccess: true,
    })

    if (existing.docs[0]) {
      await payload.update({
        collection: 'subscribers',
        id: existing.docs[0].id,
        data: {
          status: 'subscribed',
          source: str(fd, 'source', 120) || 'Website',
          sourcePage: str(fd, 'sourcePage', 300) || undefined,
        },
        overrideAccess: true,
      })
    } else {
      await payload.create({
        collection: 'subscribers',
        data: {
          email,
          name: str(fd, 'name', 120) || undefined,
          status: 'subscribed',
          source: str(fd, 'source', 120) || 'Website',
          sourcePage: str(fd, 'sourcePage', 300) || undefined,
        },
        overrideAccess: true,
      })
    }

    return {
      status: 'success',
      message: 'You’re on the list. We’ll only email when there is something worth sharing.',
    }
  } catch (err) {
    console.error('Newsletter subscription failed', err)
    return {
      status: 'error',
      message: 'Sorry, we could not add you just now. Please try again later.',
      values,
    }
  }
}

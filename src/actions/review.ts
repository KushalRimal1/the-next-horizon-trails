'use server'

import { headers } from 'next/headers'
import { payloadClient } from '@/lib/data'
import { sendNotificationEmail } from '@/lib/email'
import { claimSubmission } from '@/lib/submission-limit'

export type ReviewState = {
  status: 'idle' | 'success' | 'error'
  message?: string
  fieldErrors?: Partial<Record<'travelerName' | 'rating' | 'text' | 'consent', string>>
  values?: Record<string, string>
}

const str = (fd: FormData, key: string, max = 200) =>
  String(fd.get(key) ?? '')
    .trim()
    .slice(0, max)

export async function submitReview(_prev: ReviewState, fd: FormData): Promise<ReviewState> {
  const values = {
    travelerName: str(fd, 'travelerName', 100),
    country: str(fd, 'country', 80),
    tripName: str(fd, 'tripName', 160),
    rating: str(fd, 'rating', 1),
    text: str(fd, 'text', 2000),
    consent: fd.get('consent') ? 'on' : '',
  }

  const fieldErrors: ReviewState['fieldErrors'] = {}
  if (values.travelerName.length < 2)
    fieldErrors.travelerName = 'Please enter your name.'
  const rating = Number(values.rating)
  if (!Number.isInteger(rating) || rating < 1 || rating > 5)
    fieldErrors.rating = 'Please select a star rating from 1 to 5.'
  if (values.text.length < 15)
    fieldErrors.text = 'Please share a few words about your trip (at least 15 characters).'
  if (!values.consent)
    fieldErrors.consent = 'Please confirm this is your genuine review and may be published.'

  if (Object.keys(fieldErrors).length) {
    return { status: 'error', message: 'Please check the highlighted fields.', fieldErrors, values }
  }

  // Honeypot & minimum form time spam checks
  if (str(fd, 'website')) {
    return {
      status: 'success',
      message: 'Thank you for sharing your review! It will appear on our site once approved.',
    }
  }
  const startedAt = Number(fd.get('startedAt') || 0)
  if (startedAt && Date.now() - startedAt < 2000) {
    return {
      status: 'error',
      message: 'That was very quick. Please review your text and submit again.',
      values,
    }
  }

  const h = await headers()
  const ip =
    (h.get('x-forwarded-for') || '').split(',')[0].trim() || h.get('x-real-ip') || 'unknown'

  try {
    const payload = await payloadClient()
    if (ip !== 'unknown' && !(await claimSubmission(payload, `review-ip:${ip}`))) {
      return {
        status: 'error',
        message: 'Too many submissions from your connection. Please try again shortly.',
        values,
      }
    }

    await payload.create({
      collection: 'reviews',
      overrideAccess: true,
      data: {
        travelerName: values.travelerName,
        country: values.country || undefined,
        tripName: values.tripName || undefined,
        rating,
        text: values.text,
        source: 'direct',
        genuineConfirmed: true,
        approved: false,
      },
    })

    // Notify admin email (never fail the saved review if email has a hiccup)
    try {
      const stars = '★'.repeat(rating) + '☆'.repeat(5 - rating)
      await sendNotificationEmail(payload, {
        subject: `New traveler review (${stars}) from ${values.travelerName}`,
        replyTo: 'info@thenexthorizontrails.com',
        senderName: values.travelerName,
        text: [
          `New review submitted on The Next Horizon Trails (awaiting approval in /admin → Traveler reviews):`,
          '',
          `Name: ${values.travelerName}`,
          values.country ? `Country: ${values.country}` : null,
          values.tripName ? `Trip: ${values.tripName}` : null,
          `Rating: ${stars} (${rating}/5)`,
          '',
          `Review:`,
          values.text,
        ]
          .filter((l) => l !== null)
          .join('\n'),
      })
    } catch {
      // Review is already safely saved in the database.
    }

    return {
      status: 'success',
      message:
        'Thank you for sharing your experience! Our team will review and publish it shortly.',
    }
  } catch (err) {
    console.error('[review] submit failed:', err)
    return {
      status: 'error',
      message: 'Could not save your review right now. Please try again in a moment.',
      values,
    }
  }
}

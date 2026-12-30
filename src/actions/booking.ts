'use server'

import { headers } from 'next/headers'
import { payloadClient } from '@/lib/data'
import { sendNotificationEmail } from '@/lib/email'
import { claimSubmission } from '@/lib/submission-limit'

export type BookingState = {
  status: 'idle' | 'success' | 'error'
  message?: string
  bookingRef?: string
  paymentMethod?: 'wise' | 'swift' | 'arrival'
  depositUsd?: number
  balanceUsd?: number
  totalUsd?: number
  tripLabel?: string
  email?: string
  fieldErrors?: Partial<Record<'name' | 'email' | 'tripTitle' | 'startDate' | 'consent', string>>
}

const str = (fd: FormData, key: string, max = 200) =>
  String(fd.get(key) ?? '')
    .trim()
    .slice(0, max)

function makeRef() {
  const year = new Date().getFullYear()
  const rand = Math.floor(1000 + Math.random() * 9000)
  return `NHT-${year}-${rand}`
}

export async function submitBookingRequest(
  _prev: BookingState,
  fd: FormData,
): Promise<BookingState> {
  const name = str(fd, 'name', 120)
  const email = str(fd, 'email', 200)
  const phone = str(fd, 'phone', 50)
  const country = str(fd, 'country', 80)
  const tripTitle = str(fd, 'tripTitle', 160)
  const tier = str(fd, 'tier', 40) || 'Standard'
  const startDate = str(fd, 'startDate', 10)
  const pax = Math.max(1, Math.min(25, Number(fd.get('pax') || 1) || 1))
  const totalUsd = Math.max(0, Math.round(Number(fd.get('totalUsd') || 0) || 0))
  const depositUsd = Math.round(totalUsd * 0.2)
  const balanceUsd = Math.max(0, totalUsd - depositUsd)
  const rawMethod = str(fd, 'paymentMethod', 20)
  const paymentMethod: 'wise' | 'swift' | 'arrival' =
    rawMethod === 'swift' ? 'swift' : rawMethod === 'arrival' ? 'arrival' : 'wise'
  const notes = str(fd, 'notes', 2000)
  const consent = Boolean(fd.get('consent'))

  const fieldErrors: BookingState['fieldErrors'] = {}
  if (name.length < 2) fieldErrors.name = 'Please enter your full name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))
    fieldErrors.email = 'Please enter a valid email address.'
  if (!tripTitle) fieldErrors.tripTitle = 'Please select a trip.'
  if (startDate && !/^\d{4}-\d{2}-\d{2}$/.test(startDate))
    fieldErrors.startDate = 'Please choose a valid departure date.'
  if (!consent) fieldErrors.consent = 'Please confirm you agree to our flexible booking terms.'

  if (Object.keys(fieldErrors).length) {
    return { status: 'error', message: 'Please check the highlighted fields.', fieldErrors }
  }

  if (str(fd, 'website')) {
    return { status: 'success', message: 'Booking request received.' }
  }

  const h = await headers()
  const ip =
    (h.get('x-forwarded-for') || '').split(',')[0].trim() || h.get('x-real-ip') || 'unknown'

  try {
    const payload = await payloadClient()
    if (
      !(await claimSubmission(payload, `booking:${email.toLowerCase()}`)) ||
      (ip !== 'unknown' && !(await claimSubmission(payload, `booking-ip:${ip}`)))
    ) {
      return {
        status: 'error',
        message: 'Too many booking requests in a short time. Please wait a few minutes.',
      }
    }

    const bookingRef = makeRef()
    const methodLabel =
      paymentMethod === 'wise'
        ? 'Wise Transfer (20% Deposit)'
        : paymentMethod === 'swift'
          ? 'SWIFT Bank Wire (20% Deposit)'
          : 'Pay Deposit Invoice / Balance on Arrival'

    const messageBody = [
      `BOOKING REFERENCE: ${bookingRef}`,
      `Trip: ${tripTitle}`,
      `Tier: ${tier}`,
      `Preferred Departure: ${startDate || 'Flexible'}`,
      `Group Size: ${pax} pax`,
      totalUsd > 0 ? `Total Price: $${totalUsd.toLocaleString('en-US')} USD` : 'Total Price: To be confirmed',
      totalUsd > 0 ? `20% Deposit Due: $${depositUsd.toLocaleString('en-US')} USD` : '',
      totalUsd > 0 ? `80% Balance (on arrival): $${balanceUsd.toLocaleString('en-US')} USD` : '',
      `Payment Method: ${methodLabel}`,
      notes ? `\nSpecial Requests:\n${notes}` : '',
    ]
      .filter(Boolean)
      .join('\n')

    await payload.create({
      collection: 'inquiries',
      overrideAccess: true,
      data: {
        name,
        email,
        country: country || undefined,
        phone: phone || undefined,
        tripInterest: `BOOKING [${bookingRef}] - ${tripTitle}`,
        startDate: startDate || undefined,
        groupSize: pax,
        message: messageBody,
        privacyConsent: true,
        sourcePage: '/book',
        status: 'new',
      },
    })

    try {
      await sendNotificationEmail(payload, {
        subject: `New Booking Request ${bookingRef}: ${tripTitle} (${name})`,
        text: [
          `Name: ${name}`,
          `Email: ${email}`,
          `Phone / WhatsApp: ${phone || '-'}`,
          `Country: ${country || '-'}`,
          '',
          messageBody,
        ].join('\n'),
        replyTo: email,
        senderName: name,
        formFields: {
          bookingRef,
          trip: tripTitle,
          tier,
          startDate: startDate || 'Flexible',
          pax: String(pax),
          totalUsd: totalUsd > 0 ? `$${totalUsd}` : 'TBC',
          depositUsd: totalUsd > 0 ? `$${depositUsd}` : 'TBC',
          paymentMethod: methodLabel,
        },
      })
    } catch (emailErr) {
      console.error('Booking email notification failed (booking saved in DB)', emailErr)
    }

    return {
      status: 'success',
      bookingRef,
      paymentMethod,
      depositUsd,
      balanceUsd,
      totalUsd,
      tripLabel: `${tripTitle} (${tier})`,
      email,
      message: `Your reservation request ${bookingRef} has been received!`,
    }
  } catch (err) {
    console.error('Booking submission failed', err)
    return {
      status: 'error',
      message: 'Could not submit your booking just now. Please try again or email us directly.',
    }
  }
}

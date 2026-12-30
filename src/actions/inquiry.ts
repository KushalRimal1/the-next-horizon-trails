'use server'

import { headers } from 'next/headers'
import { payloadClient } from '@/lib/data'
import { sendNotificationEmail } from '@/lib/email'
import { claimSubmission } from '@/lib/submission-limit'

export type InquiryState = {
  status: 'idle' | 'success' | 'error'
  message?: string
  fieldErrors?: Partial<
    Record<
      'name' | 'email' | 'groupSize' | 'startDate' | 'endDate' | 'message' | 'privacyConsent',
      string
    >
  >
  values?: Record<string, string>
}

const str = (fd: FormData, key: string, max = 200) =>
  String(fd.get(key) ?? '')
    .trim()
    .slice(0, max)

export async function submitInquiry(_prev: InquiryState, fd: FormData): Promise<InquiryState> {
  const values = {
    name: str(fd, 'name', 120),
    email: str(fd, 'email', 200),
    country: str(fd, 'country', 80),
    phone: str(fd, 'phone', 50),
    tripInterest: str(fd, 'tripInterest', 160),
    startDate: str(fd, 'startDate', 10),
    endDate: str(fd, 'endDate', 10),
    flexibleDates: fd.get('flexibleDates') ? 'on' : '',
    groupSize: str(fd, 'groupSize', 4),
    message: str(fd, 'message', 4000),
    privacyConsent: fd.get('privacyConsent') ? 'on' : '',
  }

  const fieldErrors: InquiryState['fieldErrors'] = {}
  if (values.name.length < 2) fieldErrors.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email))
    fieldErrors.email = 'Please enter a valid email address so we can reply.'
  const size = values.groupSize ? Number(values.groupSize) : undefined
  if (size !== undefined && (!Number.isInteger(size) || size < 1 || size > 100))
    fieldErrors.groupSize = 'Group size must be a whole number between 1 and 100.'
  const today = new Date().toISOString().slice(0, 10)
  for (const key of ['startDate', 'endDate'] as const) {
    const value = values[key]
    if (
      value &&
      (!/^\d{4}-\d{2}-\d{2}$/.test(value) ||
        !Number.isFinite(Date.parse(value)) ||
        new Date(value).toISOString().slice(0, 10) !== value)
    )
      fieldErrors[key] = 'Please enter a valid date.'
  }
  if (values.startDate && values.startDate < today)
    fieldErrors.startDate = 'Please choose a date in the future.'
  if (values.startDate && values.endDate && values.endDate < values.startDate)
    fieldErrors.endDate = 'The end date must be after the start date.'
  if (values.message.length < 10)
    fieldErrors.message = 'Please tell us a little about your plans (at least 10 characters).'
  if (!values.privacyConsent)
    fieldErrors.privacyConsent = 'Please agree so we can use your details to reply.'

  if (Object.keys(fieldErrors).length) {
    return { status: 'error', message: 'Please check the highlighted fields.', fieldErrors, values }
  }

  // Spam checks: a hidden honeypot field (bots fill it in) and a minimum time on the form.
  if (str(fd, 'website'))
    return { status: 'success', message: 'Thank you. Your inquiry has been sent.' }
  const startedAt = Number(fd.get('startedAt') || 0)
  if (startedAt && Date.now() - startedAt < 2000) {
    return {
      status: 'error',
      message: 'That was very quick. Please check your details and press Send again.',
      values,
    }
  }

  const h = await headers()
  const ip =
    (h.get('x-forwarded-for') || '').split(',')[0].trim() || h.get('x-real-ip') || 'unknown'
  try {
    const payload = await payloadClient()
    if (
      !(await claimSubmission(payload, `email:${values.email.toLowerCase()}`)) ||
      (ip !== 'unknown' && !(await claimSubmission(payload, `ip:${ip}`)))
    ) {
      return {
        status: 'error',
        message:
          'You have sent several inquiries in a short time. Please wait ten minutes, or email us directly.',
        values,
      }
    }
    await payload.create({
      collection: 'inquiries',
      overrideAccess: true, // public visitors cannot create inquiries through the API, only through this form
      data: {
        name: values.name,
        email: values.email,
        country: values.country || undefined,
        phone: values.phone || undefined,
        tripInterest: values.tripInterest || undefined,
        startDate: values.startDate || undefined,
        endDate: values.endDate || undefined,
        flexibleDates: Boolean(values.flexibleDates),
        groupSize: size,
        message: values.message,
        privacyConsent: true,
        sourcePage: str(fd, 'sourcePage', 300) || undefined,
        status: 'new',
      },
    })

    const emailSubject = `New inquiry: ${values.tripInterest || 'General'} – ${values.name}`
    const emailText = [
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      `Phone: ${values.phone || '-'}`,
      `Country: ${values.country || '-'}`,
      `Trip: ${values.tripInterest || '-'}`,
      `Dates: ${values.startDate || '?'} to ${values.endDate || '?'}${values.flexibleDates ? ' (flexible)' : ''}`,
      `Group size: ${values.groupSize || '-'}`,
      '',
      values.message,
    ].join('\n')

    try {
      await sendNotificationEmail(payload, {
        subject: emailSubject,
        text: emailText,
        replyTo: values.email,
        senderName: values.name,
        formFields: {
          phone: values.phone || '-',
          country: values.country || '-',
          trip: values.tripInterest || 'General',
          dates: `${values.startDate || '?'} to ${values.endDate || '?'}${values.flexibleDates ? ' (flexible)' : ''}`,
          groupSize: values.groupSize || '-',
          message: values.message,
        },
      })
    } catch (emailErr) {
      console.error('Inquiry email notification failed (inquiry saved in DB)', emailErr)
    }

    return {
      status: 'success',
      message: `Thank you, ${values.name.split(' ')[0]}. We have received your inquiry and will reply to ${values.email} soon.`,
    }
  } catch (err) {
    console.error('Inquiry submission failed', err)
    return {
      status: 'error',
      message:
        'Sorry, we could not send your inquiry just now. Please try again in a moment, or email us directly.',
      values,
    }
  }
}

export type ChatMessageResult = {
  status: 'success' | 'error'
  message: string
}

export async function submitChatMessage(input: {
  name: string
  email: string
  message: string
  sourcePage?: string
}): Promise<ChatMessageResult> {
  const name = String(input.name ?? '').trim().slice(0, 120)
  const email = String(input.email ?? '').trim().slice(0, 200)
  const message = String(input.message ?? '').trim().slice(0, 4000)
  const sourcePage = String(input.sourcePage ?? 'Chatbot widget').trim().slice(0, 300)

  if (name.length < 2) {
    return { status: 'error', message: 'Please enter your name.' }
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return { status: 'error', message: 'Please enter a valid email address.' }
  }
  if (message.length < 2) {
    return { status: 'error', message: 'Please enter a message.' }
  }

  const h = await headers()
  const ip =
    (h.get('x-forwarded-for') || '').split(',')[0].trim() || h.get('x-real-ip') || 'unknown'

  try {
    const payload = await payloadClient()
    if (
      !(await claimSubmission(payload, `chat-email:${email.toLowerCase()}`)) ||
      (ip !== 'unknown' && !(await claimSubmission(payload, `chat-ip:${ip}`)))
    ) {
      return {
        status: 'error',
        message: 'You have sent several messages in a short time. Please wait a few minutes and try again.',
      }
    }

    await payload.create({
      collection: 'inquiries',
      overrideAccess: true,
      data: {
        name,
        email,
        tripInterest: 'Chatbot message',
        message,
        privacyConsent: true,
        sourcePage,
        status: 'new',
      },
    })

    const emailSubject = `New chatbot message – ${name}`
    const emailText = [
      `Source: Chatbot widget`,
      `Page: ${sourcePage}`,
      `Name: ${name}`,
      `Email: ${email}`,
      '',
      message,
    ].join('\n')

    try {
      await sendNotificationEmail(payload, {
        subject: emailSubject,
        text: emailText,
        replyTo: email,
        senderName: name,
        formFields: {
          source: `Chatbot (${sourcePage})`,
          message,
        },
      })
    } catch (emailErr) {
      console.error('Chatbot email notification failed (message saved in DB)', emailErr)
    }

    return {
      status: 'success',
      message: `Thank you, ${name.split(' ')[0]}! Your message has been sent to our team in Kathmandu. We will reply to ${email} soon.`,
    }
  } catch (err) {
    console.error('Chatbot message submission failed', err)
    return {
      status: 'error',
      message: 'Could not send right now. Please try WhatsApp or our contact page.',
    }
  }
}

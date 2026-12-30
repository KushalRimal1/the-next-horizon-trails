import type { Payload } from 'payload'
import { getSettings } from '@/lib/data'

export type EmailDeliveryResult = {
  delivered: boolean
  channel: 'smtp' | 'resend' | 'formsubmit' | 'none'
  recipient: string
  error?: string
}

type NotificationPayload = {
  subject: string
  text: string
  replyTo: string
  senderName: string
  formFields?: Record<string, string>
}

const cleanEnv = (v?: string) => (v ?? '').replace(/[\r\n]+/g, ' ').trim()

export async function resolveNotifyEmail(): Promise<string> {
  const settings = await getSettings()
  return (
    (settings.contact?.email && !settings.contact.isPlaceholder
      ? settings.contact.email.trim()
      : null) ||
    cleanEnv(process.env.INQUIRY_NOTIFY_EMAIL) ||
    settings.contact?.email?.trim() ||
    'info@thenexthorizontrails.com'
  )
}

/**
 * Delivers notification emails via SMTP (when configured), Resend, or FormSubmit fallback.
 * Always falls through to the next channel if the primary channel fails.
 */
export async function sendNotificationEmail(
  payload: Payload,
  data: NotificationPayload,
): Promise<EmailDeliveryResult> {
  const notify = await resolveNotifyEmail()
  if (!notify) {
    return { delivered: false, channel: 'none', recipient: '', error: 'No recipient email configured' }
  }

  let lastError: string | undefined

  if (process.env.SMTP_HOST) {
    try {
      await payload.sendEmail({
        to: notify,
        replyTo: data.replyTo,
        subject: data.subject,
        text: data.text,
      })
      payload.logger.info(`Email delivered via SMTP to ${notify}`)
      return { delivered: true, channel: 'smtp', recipient: notify }
    } catch (err) {
      lastError = err instanceof Error ? err.message : String(err)
      payload.logger.error({ err }, 'SMTP notification email failed; trying fallback channel')
    }
  }

  const resendKey = cleanEnv(process.env.RESEND_API_KEY)
  if (resendKey) {
    try {
      const envFrom = cleanEnv(process.env.EMAIL_FROM_ADDRESS)
      const fromAddress =
        envFrom && !/@gmail\.com\b/i.test(envFrom)
          ? envFrom
          : 'The Next Horizon Trails <info@thenexthorizontrails.com>'
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [notify],
          reply_to: data.replyTo,
          subject: data.subject,
          text: data.text,
        }),
        signal: AbortSignal.timeout(10_000),
      })
      if (res.ok) {
        payload.logger.info(`Email delivered via Resend to ${notify}`)
        return { delivered: true, channel: 'resend', recipient: notify }
      }
      const detail = await res.text().catch(() => '')
      lastError = `Resend returned ${res.status}: ${detail}`
      payload.logger.error(lastError)
    } catch (err) {
      lastError = err instanceof Error ? err.message : String(err)
      payload.logger.error({ err }, 'Resend notification email failed; trying fallback channel')
    }
  }

  try {
    const origin = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'
    const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(notify)}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Referer: origin,
        Origin: origin,
      },
      body: JSON.stringify({
        name: data.senderName,
        email: data.replyTo,
        ...(data.formFields ?? {}),
        _subject: data.subject,
        _replyto: data.replyTo,
        _template: 'table',
      }),
      signal: AbortSignal.timeout(10_000),
    })
    if (res.ok) {
      payload.logger.info(`Email delivered via FormSubmit relay to ${notify}`)
      return { delivered: true, channel: 'formsubmit', recipient: notify }
    }
    const detail = await res.text().catch(() => '')
    lastError = `FormSubmit relay returned ${res.status}: ${detail}`
    payload.logger.warn(lastError)
  } catch (err) {
    lastError = err instanceof Error ? err.message : String(err)
    payload.logger.error({ err }, 'FormSubmit relay failed')
  }

  return { delivered: false, channel: 'none', recipient: notify, error: lastError }
}

import { siteUrl } from '@/lib/format'

/**
 * Small floating WhatsApp link. Only rendered when a WhatsApp number exists in
 * Site settings, so no fake contact channel ever appears on the site.
 */
export function WhatsAppFloat({ number, message }: { number?: string | null; message?: string }) {
  const digits = (number || '').replace(/\D/g, '')
  if (!digits) return null
  const text = message || 'Hello, I would like to ask about a trip in Nepal.'
  const href = `https://wa.me/${digits}?text=${encodeURIComponent(`${text} (${siteUrl()})`)}`
  return (
    <a
      className="wa-float"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
    >
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12.04 2.5a9.42 9.42 0 0 0-8.16 14.13L2.5 21.5l4.98-1.31a9.42 9.42 0 1 0 4.56-17.69Zm0 1.8a7.62 7.62 0 0 1 3.77 14.23l-.4.22-3.37.88.9-3.24-.24-.4a7.62 7.62 0 0 1-5.8-11.21 7.58 7.58 0 0 1 5.14-4.48Zm-3.1 3.9c-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.48 0 1.47 1.07 2.88 1.22 3.08.15.2 2.08 3.3 5.14 4.5 2.54 1 3.06.8 3.61.75.55-.05 1.78-.73 2.03-1.43.25-.7.25-1.3.18-1.43-.07-.12-.27-.2-.57-.35-.3-.15-1.78-.88-2.06-.98-.27-.1-.47-.15-.67.15-.2.3-.77.98-.95 1.18-.17.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.5-.9-.8-1.5-1.78-1.67-2.08-.18-.3-.02-.47.13-.62.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.63-.92-2.23-.24-.58-.49-.5-.67-.51h-.57Z" />
      </svg>
      <span>WhatsApp</span>
    </a>
  )
}

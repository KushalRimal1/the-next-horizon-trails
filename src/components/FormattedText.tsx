import type { ReactNode } from 'react'

/**
 * Renders plain text with lightweight **bold** formatting using pure React
 * elements (no dangerouslySetInnerHTML, zero XSS risk).
 */
export function FormattedText({ text }: { text?: string | null }): ReactNode {
  if (!text) return null
  const parts = text.split(/(\*\*[^*\r\n]+?\*\*)/g)
  if (parts.length === 1) return text
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>
    }
    return part
  })
}

/** Strips **bold** markers for meta descriptions, OpenGraph, and Twitter cards. */
export function stripBoldMarkers(text?: string | null): string | undefined {
  if (!text) return undefined
  return text.replace(/\*\*([^*\r\n]+?)\*\*/g, '$1')
}

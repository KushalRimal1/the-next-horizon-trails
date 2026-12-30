import type { ReactNode } from 'react'

/**
 * Renders plain text with lightweight inline formatting using pure React
 * elements (no dangerouslySetInnerHTML, zero XSS risk):
 *   **bold**       -> <strong>bold</strong>
 *   *italic*       -> <em>italic</em>
 *   __underline__  -> <u>underline</u>
 */
const INLINE_TOKEN_RE = /(\*\*[^*\r\n]+?\*\*|__[^_\r\n]+?__|\*[^*\r\n]+?\*)/g

export function FormattedText({ text }: { text?: string | null }): ReactNode {
  if (!text) return null
  const parts = text.split(INLINE_TOKEN_RE)
  if (parts.length === 1) return text
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>
    }
    if (part.startsWith('__') && part.endsWith('__') && part.length > 4) {
      return <u key={idx}>{part.slice(2, -2)}</u>
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return <em key={idx}>{part.slice(1, -1)}</em>
    }
    return part
  })
}

/** Strips inline formatting markers for meta descriptions, OpenGraph, and Twitter cards. */
export function stripBoldMarkers(text?: string | null): string | undefined {
  if (!text) return undefined
  return text
    .replace(/\*\*([^*\r\n]+?)\*\*/g, '$1')
    .replace(/__([^_\r\n]+?)__/g, '$1')
    .replace(/\*([^*\r\n]+?)\*/g, '$1')
}

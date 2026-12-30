import { RichText as LexicalRichText } from '@payloadcms/richtext-lexical/react'
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import { injectContextualLinks } from '@/lib/auto-links'
import { safeRichText } from '@/lib/safe-rich-text'

export function RichText({
  data,
  currentPath,
  autoLink = true,
}: {
  data?: unknown
  currentPath?: string
  autoLink?: boolean
}) {
  if (!data || typeof data !== 'object' || !('root' in (data as object))) return null
  const safe = safeRichText(data)
  const linked = autoLink ? injectContextualLinks(safe, currentPath) : safe
  return (
    <div className="rich">
      <LexicalRichText data={linked as SerializedEditorState} disableContainer />
    </div>
  )
}

/** Plain text from Lexical JSON, used for meta descriptions and reading time. */
export function lexicalToPlainText(data: unknown): string {
  const out: string[] = []
  const walk = (node: unknown) => {
    if (!node || typeof node !== 'object') return
    const n = node as { text?: string; children?: unknown[]; type?: string }
    if (typeof n.text === 'string') out.push(n.text)
    if (Array.isArray(n.children)) {
      n.children.forEach(walk)
      if (n.type === 'paragraph' || n.type === 'heading' || n.type === 'listitem') out.push(' ')
    }
  }
  walk((data as { root?: unknown })?.root)
  return out.join('').replace(/\s+/g, ' ').trim()
}

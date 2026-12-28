/** Tiny helper to build Lexical rich text JSON for seed content. */
type Block = string | { h2: string } | { h3: string } | { ul: string[] } | { ol: string[] }

const text = (t: string) => {
  // Support **bold** segments.
  const parts = t.split(/(\*\*[^*]+\*\*)/g).filter(Boolean)
  return parts.map((p) => ({
    type: 'text',
    text: p.startsWith('**') ? p.slice(2, -2) : p,
    format: p.startsWith('**') ? 1 : 0,
    detail: 0,
    mode: 'normal',
    style: '',
    version: 1,
  }))
}

const base = { format: '', indent: 0, version: 1, direction: 'ltr' as const }

export function rt(...blocks: Block[]) {
  const children = blocks.map((b) => {
    if (typeof b === 'string') return { ...base, type: 'paragraph', textFormat: 0, textStyle: '', children: text(b) }
    if ('h2' in b) return { ...base, type: 'heading', tag: 'h2', children: text(b.h2) }
    if ('h3' in b) return { ...base, type: 'heading', tag: 'h3', children: text(b.h3) }
    const ordered = 'ol' in b
    const items = ordered ? b.ol : b.ul
    return {
      ...base,
      type: 'list',
      listType: ordered ? 'number' : 'bullet',
      start: 1,
      tag: ordered ? 'ol' : 'ul',
      children: items.map((it, i) => ({ ...base, type: 'listitem', value: i + 1, children: text(it) })),
    }
  })
  return { root: { ...base, type: 'root', children } }
}

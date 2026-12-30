/**
 * Injects natural, first-occurrence contextual internal links directly inside
 * Lexical rich-text paragraphs (zero DB changes, real SSR <a> tags for Google).
 *
 * Rules:
 * - Never links to currentPath (no self-links).
 * - Links only the FIRST occurrence of each destination/topic per page.
 * - Never wraps text inside existing links or headings.
 */

type LinkRule = { phrase: string; href: string }

const LINK_RULES: LinkRule[] = [
  // Longest phrases first so specific tours match before shorter names
  {
    phrase: 'Everest Base Camp Helicopter Tour',
    href: '/helicopter-tours/everest-base-camp-helicopter-tour',
  },
  {
    phrase: 'Everest Helicopter Tour',
    href: '/helicopter-tours/everest-base-camp-helicopter-tour',
  },
  {
    phrase: 'Annapurna Base Camp Helicopter Tour',
    href: '/helicopter-tours/annapurna-base-camp-helicopter-tour',
  },
  { phrase: 'Everest Base Camp Trek', href: '/nepal-treks/everest-base-camp-trek' },
  { phrase: 'Everest Base Camp', href: '/nepal-treks/everest-base-camp-trek' },
  { phrase: 'Gokyo Lakes', href: '/nepal-treks/everest-gokyo-lake-trek' },
  { phrase: 'Gokyo Valley', href: '/nepal-treks/everest-gokyo-lake-trek' },
  { phrase: 'Gokyo Lake', href: '/nepal-treks/everest-gokyo-lake-trek' },
  { phrase: 'Island Peak', href: '/nepal-treks/island-peak-climbing' },
  { phrase: 'Imja Tse', href: '/nepal-treks/island-peak-climbing' },
  { phrase: 'Mera Peak', href: '/nepal-treks/mera-peak-climbing' },
  { phrase: 'Lobuche East', href: '/nepal-treks/lobuche-east-peak-climbing' },
  { phrase: 'Cho La Pass', href: '/nepal-treks/ebc-trek-with-chola-pass' },
  { phrase: 'Renjo La Pass', href: '/nepal-treks/gokyo-lake-renjo-la-pass-trek' },
  { phrase: 'Annapurna Base Camp', href: '/nepal-treks/annapurna-base-camp-trek' },
  { phrase: 'Annapurna Circuit', href: '/nepal-treks/annapurna-circuit-trek' },
  { phrase: 'Tilicho Lake', href: '/nepal-treks/annapurna-circuit-tilicho-lake-trek' },
  { phrase: 'Mardi Himal', href: '/nepal-treks/mardi-himal-trek' },
  { phrase: 'Poon Hill', href: '/nepal-treks/ghorepani-poon-hill-trek' },
  { phrase: 'Langtang Valley', href: '/nepal-treks/langtang-valley-trek' },
  { phrase: 'Gosaikunda', href: '/nepal-treks/langtang-gosaikunda-lake-trek' },
  { phrase: 'Manaslu Circuit', href: '/nepal-treks/manaslu-circuit-trek' },
  { phrase: 'Tsum Valley', href: '/nepal-treks/tsum-valley-trek' },
  { phrase: 'Upper Mustang', href: '/nepal-treks/upper-mustang-trek' },
  { phrase: 'Kathmandu Valley', href: '/tours/kathmandu-valley-tour' },
  { phrase: 'Chitwan National Park', href: '/tours/chitwan-tour' },
  { phrase: 'Lumbini', href: '/tours/lumbini-tour' },
  { phrase: 'altitude sickness', href: '/travel-guide/altitude-sickness-explained' },
  { phrase: 'acclimatization', href: '/travel-guide/altitude-sickness-explained' },
  { phrase: 'acclimatisation', href: '/travel-guide/altitude-sickness-explained' },
  { phrase: 'packing list', href: '/travel-guide/what-to-pack-for-a-teahouse-trek' },
].sort((a, b) => b.phrase.length - a.phrase.length)

type LexicalNode = {
  type?: string
  text?: string
  children?: LexicalNode[]
  [key: string]: unknown
}

function escapeRegExp(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function makeLinkNode(text: string, href: string, sourceNode: LexicalNode): LexicalNode {
  return {
    type: 'link',
    version: 3,
    direction: null,
    format: '',
    indent: 0,
    fields: {
      linkType: 'custom',
      url: href,
      newTab: false,
    },
    children: [
      {
        ...sourceNode,
        type: 'text',
        text,
      },
    ],
  }
}

export function injectContextualLinks(data: unknown, currentPath?: string): unknown {
  if (!data || typeof data !== 'object' || !('root' in (data as object))) return data

  const usedHrefs = new Set<string>()
  const normalizedCurrent = currentPath?.replace(/\/$/, '') || ''
  if (normalizedCurrent) usedHrefs.add(normalizedCurrent)

  const activeRules = LINK_RULES.filter((r) => r.href !== normalizedCurrent)
  if (!activeRules.length) return data

  const walkChildren = (children: LexicalNode[], insideProtected: boolean): LexicalNode[] => {
    const out: LexicalNode[] = []
    for (const node of children) {
      if (!node || typeof node !== 'object') {
        out.push(node)
        continue
      }

      if (node.type === 'text' && typeof node.text === 'string' && !insideProtected) {
        out.push(...splitTextNodeWithLinks(node))
        continue
      }

      const isProtected =
        insideProtected ||
        node.type === 'link' ||
        node.type === 'autolink' ||
        node.type === 'heading'

      if (Array.isArray(node.children)) {
        out.push({ ...node, children: walkChildren(node.children, isProtected) })
      } else {
        out.push(node)
      }
    }
    return out
  }

  const splitTextNodeWithLinks = (node: LexicalNode): LexicalNode[] => {
    const text = node.text as string
    if (!text.trim()) return [node]

    // Find the earliest matching rule that hasn't been linked yet on this page
    let best: { index: number; length: number; rule: LinkRule } | null = null
    for (const rule of activeRules) {
      if (usedHrefs.has(rule.href)) continue
      const re = new RegExp(`\\b${escapeRegExp(rule.phrase)}\\b`, 'i')
      const m = re.exec(text)
      if (m && (!best || m.index < best.index)) {
        best = { index: m.index, length: m[0].length, rule }
      }
    }

    if (!best) return [node]
    usedHrefs.add(best.rule.href)

    const before = text.slice(0, best.index)
    const match = text.slice(best.index, best.index + best.length)
    const after = text.slice(best.index + best.length)

    const parts: LexicalNode[] = []
    if (before) parts.push({ ...node, text: before })
    parts.push(makeLinkNode(match, best.rule.href, node))
    if (after) parts.push(...splitTextNodeWithLinks({ ...node, text: after }))
    return parts
  }

  const root = (data as { root: LexicalNode }).root
  if (!root || !Array.isArray(root.children)) return data
  return {
    ...(data as Record<string, unknown>),
    root: {
      ...root,
      children: walkChildren(root.children, false),
    },
  }
}

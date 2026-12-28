/** Lexical JSON is rendered as React elements, never raw HTML. Strip unsafe URL schemes too. */
export function safeRichText(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(safeRichText)
  if (!value || typeof value !== 'object') return value
  return Object.fromEntries(
    Object.entries(value).map(([key, child]) => {
      if ((key === 'url' || key === 'href') && typeof child === 'string') {
        const url = child.trim()
        const allowed =
          /^(https?:\/\/|mailto:|tel:|#|\/(?!\/))/i.test(url) && !/[\\\u0000-\u001f]/.test(url)
        return [key, allowed ? url : '#']
      }
      return [key, safeRichText(child)]
    }),
  )
}

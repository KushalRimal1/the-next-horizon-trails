'use client'

import { useEffect } from 'react'

type FormatSpec = {
  marker: string
  label: string
  title: string
  style: Partial<CSSStyleDeclaration>
}

const FORMATS: FormatSpec[] = [
  {
    marker: '**',
    label: 'B',
    title: 'Bold (Ctrl+B)',
    style: { fontWeight: '800' },
  },
  {
    marker: '*',
    label: 'I',
    title: 'Italic (Ctrl+I)',
    style: { fontStyle: 'italic', fontFamily: 'Georgia, serif' },
  },
  {
    marker: '__',
    label: 'U',
    title: 'Underline (Ctrl+U)',
    style: { textDecoration: 'underline' },
  },
]

function setNativeValue(textarea: HTMLTextAreaElement, value: string) {
  const proto = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value')
  if (proto?.set) proto.set.call(textarea, value)
  else textarea.value = value
  textarea.dispatchEvent(new Event('input', { bubbles: true }))
  textarea.dispatchEvent(new Event('change', { bubbles: true }))
}

function toggleFormat(textarea: HTMLTextAreaElement, marker: string) {
  const start = textarea.selectionStart ?? 0
  const end = textarea.selectionEnd ?? 0
  const value = textarea.value
  const selected = value.slice(start, end)
  const mLen = marker.length

  // Case 1: Selected text itself is wrapped with marker
  const isSingleStar = marker === '*'
  const wrappedInside =
    selected.length >= mLen * 2 &&
    selected.startsWith(marker) &&
    selected.endsWith(marker) &&
    !(isSingleStar && selected.startsWith('**') && selected.endsWith('**'))

  // Case 2: Surrounding characters wrap the selection
  const before = value.slice(Math.max(0, start - mLen), start)
  const after = value.slice(end, end + mLen)
  const wrappedOutside =
    before === marker &&
    after === marker &&
    !(
      isSingleStar &&
      value.slice(Math.max(0, start - 2), start) === '**' &&
      value.slice(end, end + 2) === '**'
    )

  if (wrappedInside) {
    const inner = selected.slice(mLen, -mLen)
    const next = value.slice(0, start) + inner + value.slice(end)
    setNativeValue(textarea, next)
    textarea.focus()
    textarea.setSelectionRange(start, start + inner.length)
    return
  }

  if (wrappedOutside) {
    const next = value.slice(0, start - mLen) + selected + value.slice(end + mLen)
    setNativeValue(textarea, next)
    textarea.focus()
    textarea.setSelectionRange(start - mLen, end - mLen)
    return
  }

  // Wrap selection (or insert placeholder markers if nothing selected)
  const next = value.slice(0, start) + marker + selected + marker + value.slice(end)
  setNativeValue(textarea, next)
  textarea.focus()
  if (selected.length === 0) {
    textarea.setSelectionRange(start + mLen, start + mLen)
  } else {
    textarea.setSelectionRange(start + mLen, end + mLen)
  }
}

function attachToolbar(textarea: HTMLTextAreaElement) {
  if (textarea.dataset.tnhFormatBar === '1') return
  if (textarea.readOnly || textarea.disabled) return
  // Skip tiny internal/code textareas
  if (textarea.closest('.monaco-editor, .lexical-editor, .CodeMirror')) return

  const parent = textarea.parentElement
  if (!parent) return

  textarea.dataset.tnhFormatBar = '1'

  const bar = document.createElement('div')
  bar.className = 'tnh-fmt-bar'
  bar.setAttribute('role', 'toolbar')
  bar.setAttribute('aria-label', 'Text formatting')
  Object.assign(bar.style, {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    marginBottom: '6px',
    padding: '3px 6px',
    borderRadius: '6px',
    border: '1px solid var(--theme-elevation-200, rgba(128,128,128,0.28))',
    background: 'var(--theme-elevation-50, rgba(128,128,128,0.08))',
    width: 'fit-content',
  })

  for (const spec of FORMATS) {
    const btn = document.createElement('button')
    btn.type = 'button'
    btn.textContent = spec.label
    btn.title = spec.title
    btn.setAttribute('aria-label', spec.title)
    Object.assign(btn.style, {
      minWidth: '28px',
      height: '26px',
      padding: '0 7px',
      borderRadius: '5px',
      border: '1px solid transparent',
      background: 'transparent',
      color: 'var(--theme-text, inherit)',
      fontSize: '13px',
      lineHeight: '1',
      cursor: 'pointer',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'background 0.12s ease, border-color 0.12s ease',
      ...spec.style,
    })

    btn.addEventListener('mouseenter', () => {
      btn.style.background = 'var(--theme-elevation-150, rgba(128,128,128,0.2))'
      btn.style.borderColor = 'var(--theme-elevation-250, rgba(128,128,128,0.38))'
    })
    btn.addEventListener('mouseleave', () => {
      btn.style.background = 'transparent'
      btn.style.borderColor = 'transparent'
    })
    btn.addEventListener('mousedown', (e) => {
      // Keep selection inside textarea on click
      e.preventDefault()
    })
    btn.addEventListener('click', (e) => {
      e.preventDefault()
      toggleFormat(textarea, spec.marker)
    })
    bar.appendChild(btn)
  }

  const hint = document.createElement('span')
  hint.textContent = 'Select text & click B / I / U'
  Object.assign(hint.style, {
    marginLeft: '6px',
    fontSize: '11px',
    opacity: '0.65',
    userSelect: 'none',
    whiteSpace: 'nowrap',
  })
  bar.appendChild(hint)

  parent.insertBefore(bar, textarea)

  // Keyboard shortcuts: Ctrl/Cmd + B / I / U
  textarea.addEventListener('keydown', (e) => {
    if (!(e.ctrlKey || e.metaKey) || e.altKey || e.shiftKey) return
    const key = e.key.toLowerCase()
    if (key === 'b') {
      e.preventDefault()
      toggleFormat(textarea, '**')
    } else if (key === 'i') {
      e.preventDefault()
      toggleFormat(textarea, '*')
    } else if (key === 'u') {
      e.preventDefault()
      toggleFormat(textarea, '__')
    }
  })
}

function scanAllTextareas() {
  document.querySelectorAll('textarea').forEach((el) => {
    if (el instanceof HTMLTextAreaElement) attachToolbar(el)
  })
}

export function FormatToolbarProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    scanAllTextareas()
    const observer = new MutationObserver(() => {
      scanAllTextareas()
    })
    observer.observe(document.body, { childList: true, subtree: true })
    return () => observer.disconnect()
  }, [])

  return <>{children}</>
}

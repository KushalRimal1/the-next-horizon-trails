'use client'
import { useSelection } from '@payloadcms/ui'
import { useState } from 'react'

export function ExportInquiries() {
  const selection = useSelection()
  const [pending, setPending] = useState(false)
  const [message, setMessage] = useState('')
  const ids = selection.getSelectedIds()
  async function download() {
    if (!ids.length || !window.confirm(`Export ${ids.length} selected customer records as CSV?`))
      return
    setPending(true)
    setMessage('')
    try {
      const response = await fetch('/api/inquiries/export-selected', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ids }),
      })
      if (!response.ok) throw new Error('Export failed. Please sign in and try again.')
      const url = URL.createObjectURL(await response.blob())
      const a = document.createElement('a')
      a.href = url
      a.download = 'enquiries.csv'
      a.click()
      URL.revokeObjectURL(url)
      setMessage(`Exported ${ids.length} records.`)
    } catch (error) {
      setMessage(String(error instanceof Error ? error.message : error))
    } finally {
      setPending(false)
    }
  }
  return (
    <div style={{ marginBottom: 16 }}>
      <button
        className="btn btn--style-secondary"
        type="button"
        disabled={pending || !ids.length}
        onClick={download}
      >
        {pending ? 'Exporting…' : `Export selected (${ids.length}) as CSV`}
      </button>
      <p role="status">
        {message ||
          'Select individual records or the current page to export. All-pages selection is not exported.'}
      </p>
    </div>
  )
}

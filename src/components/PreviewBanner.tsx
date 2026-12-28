'use client'

import { RefreshRouteOnSave } from '@payloadcms/live-preview-react'
import { usePathname, useRouter } from 'next/navigation'

/** Shown only to editors in preview mode. Refreshes the page when a draft is saved. */
export function PreviewBanner({ serverURL }: { serverURL: string }) {
  const router = useRouter()
  const pathname = usePathname()
  return (
    <div className="preview-bar" role="status">
      <RefreshRouteOnSave refresh={() => router.refresh()} serverURL={serverURL} />
      <div className="wrap">
        <span>
          <strong>Preview mode.</strong> You are seeing unpublished drafts. Visitors see the published version.
        </span>
        <a href={`/next/exit-preview?path=${encodeURIComponent(pathname)}`}>Exit preview</a>
      </div>
    </div>
  )
}

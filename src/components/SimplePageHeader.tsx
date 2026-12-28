import Link from 'next/link'
import { Fragment } from 'react'
import { RichText } from './RichText'
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'

export type SimpleCrumb = {
  label: string
  href?: string
}

export function SimplePageHeader({
  title,
  crumbs,
  intro,
  paragraphs,
  richText,
}: {
  title: string
  crumbs: SimpleCrumb[]
  intro?: string | null
  paragraphs?: string[]
  richText?: SerializedEditorState | null
}) {
  const allCrumbs: SimpleCrumb[] = [{ label: 'Home', href: '/' }, ...crumbs]

  return (
    <header className="simple-page-header">
      <div className="wrap">
        <nav className="simple-crumbs" aria-label="Breadcrumb">
          {allCrumbs.map((crumb, idx) => {
            const isLast = idx === allCrumbs.length - 1
            return (
              <Fragment key={`${crumb.label}-${idx}`}>
                {idx > 0 ? (
                  <span className="simple-crumb-sep" aria-hidden="true">
                    »
                  </span>
                ) : null}
                {isLast || !crumb.href ? (
                  <span className="simple-crumb-current" aria-current="page">
                    {crumb.label}
                  </span>
                ) : (
                  <Link href={crumb.href} className="simple-crumb-link">
                    {crumb.label}
                  </Link>
                )}
              </Fragment>
            )
          })}
        </nav>

        <h1 className="simple-page-title">{title}</h1>

        <div className="simple-page-body">
          {richText ? (
            <RichText data={richText} />
          ) : paragraphs?.length ? (
            paragraphs.map((text, idx) => <p key={idx}>{text}</p>)
          ) : intro ? (
            <p>{intro}</p>
          ) : null}
        </div>
      </div>
    </header>
  )
}

import { Breadcrumbs, type Crumb } from './Breadcrumbs'
import { FormattedText } from './FormattedText'
import { Img, PhotoCredit } from './Img'
import type { Media } from '@/payload-types'

export function PageHero({
  title,
  intro,
  eyebrow,
  image,
  crumbs,
  children,
}: {
  title: string
  intro?: string | null
  eyebrow?: string | null
  image?: Media | number | null
  crumbs?: Crumb[]
  children?: React.ReactNode
}) {
  return (
    <header className="hero page-hero">
      {image ? (
        <div className="hero-media">
          <Img media={image} sizes="100vw" priority quality={85} />
        </div>
      ) : null}
      <div className="wrap">
        <div className="hero-inner">
          {crumbs ? <Breadcrumbs items={crumbs} /> : null}
          {eyebrow ? <p className="eyebrow" style={{ marginTop: 18 }}>{eyebrow}</p> : null}
          <h1>{title}</h1>
          {intro ? (
            <p className="lead">
              <FormattedText text={intro} />
            </p>
          ) : null}
          {children}
        </div>
      </div>
      <PhotoCredit media={image} className="photo-credit" />
    </header>
  )
}

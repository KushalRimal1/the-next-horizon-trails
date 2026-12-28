import Image from 'next/image'
import { mediaSrc } from '@/lib/format'
import type { Media } from '@/payload-types'

type Props = {
  media?: Media | number | null
  sizes: string
  priority?: boolean
  quality?: 75 | 85
  className?: string
  alt?: string
  showPlaceholderBadge?: boolean
}

/** Responsive, optimised CMS image that fills its (position: relative) parent. */
export function Img({ media, sizes, priority, quality = 75, className, alt, showPlaceholderBadge = true }: Props) {
  if (!media || typeof media !== 'object' || !media.url) return null
  const focal =
    typeof media.focalX === 'number' && typeof media.focalY === 'number' ? `${media.focalX}% ${media.focalY}%` : 'center'
  const isDirectWebp =
    media.mimeType === 'image/svg+xml' ||
    media.mimeType === 'image/webp' ||
    Boolean(media.url?.endsWith('.webp'))

  return (
    <>
      <Image
        src={mediaSrc(media.url)}
        alt={alt ?? media.alt ?? ''}
        fill
        sizes={sizes}
        priority={priority}
        quality={quality}
        className={className}
        style={{ objectFit: 'cover', objectPosition: focal }}
        unoptimized={isDirectWebp || process.env.NODE_ENV === 'development'}
      />
      {showPlaceholderBadge && media.usageRights === 'placeholder' ? <span className="placeholder-badge">Placeholder image</span> : null}
    </>
  )
}

/** Photo credits are hidden beneath images so photography presents as part of the site's own gallery. */
export function PhotoCredit(_props: { media?: Media | number | null; className?: string }) {
  return null
}

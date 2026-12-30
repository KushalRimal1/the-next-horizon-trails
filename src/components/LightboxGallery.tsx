'use client'

import { useCallback, useEffect, useState } from 'react'
import { Img, PhotoCredit } from './Img'
import type { Media } from '@/payload-types'

export type GalleryImage = { id: number; media: Media; caption?: string }

export function LightboxGallery({ images, title }: { images: GalleryImage[]; title: string }) {
  const [index, setIndex] = useState<number | null>(null)
  const open = index !== null

  const close = useCallback(() => setIndex(null), [])
  const next = useCallback(
    () => setIndex((current) => (current === null ? null : (current + 1) % images.length)),
    [images.length],
  )
  const previous = useCallback(
    () =>
      setIndex((current) =>
        current === null ? null : (current - 1 + images.length) % images.length,
      ),
    [images.length],
  )

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
      if (event.key === 'ArrowRight') next()
      if (event.key === 'ArrowLeft') previous()
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [open, close, next, previous])

  if (!images.length) return null
  const current = index !== null ? images[index] : null
  const rem = images.length > 3 ? (images.length - 3) % 3 : 0

  return (
    <>
      <div className="gallery gallery--interactive" data-count={images.length} data-rem={rem}>
        {images.map((image, imageIndex) => (
          <button
            type="button"
            key={image.id}
            className="gallery-item"
            onClick={() => setIndex(imageIndex)}
            aria-label={`Open photo ${imageIndex + 1} of ${images.length}${image.caption ? `: ${image.caption}` : ''}`}
          >
            <Img media={image.media} sizes="(max-width: 640px) 50vw, 400px" />
            {image.caption ? <span>{image.caption}</span> : null}
            <em className="gallery-zoom" aria-hidden="true">
              +
            </em>
          </button>
        ))}
      </div>

      {current && index !== null ? (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={`${title} photo gallery`}>
          <button type="button" className="lightbox-backdrop" onClick={close} aria-label="Close gallery" />
          <div className="lightbox-inner">
            <div className="lightbox-toolbar">
              <span>
                {index + 1} / {images.length}
              </span>
              <button type="button" onClick={close} aria-label="Close gallery">
                Close <span aria-hidden="true">×</span>
              </button>
            </div>
            <figure>
              <div className="lightbox-media">
                <Img media={current.media} sizes="100vw" quality={85} showPlaceholderBadge={false} />
              </div>
              <figcaption>
                {current.caption ? <span>{current.caption}</span> : null}
                <PhotoCredit media={current.media} />
              </figcaption>
            </figure>
            {images.length > 1 ? (
              <>
                <button type="button" className="lightbox-nav lightbox-nav--prev" onClick={previous} aria-label="Previous photo">
                  ←
                </button>
                <button type="button" className="lightbox-nav lightbox-nav--next" onClick={next} aria-label="Next photo">
                  →
                </button>
              </>
            ) : null}
          </div>
        </div>
      ) : null}
    </>
  )
}

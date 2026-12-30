'use client'

import Link from 'next/link'
import { useState } from 'react'
import type { Review } from '@/payload-types'

export function ReviewsCarousel({ reviews }: { reviews: Review[] }) {
  const [page, setPage] = useState(0)
  const pageSize = 3
  const pageCount = Math.max(1, Math.ceil(reviews.length / pageSize))
  const visible = reviews.slice(page * pageSize, page * pageSize + pageSize)

  return (
    <section className="reviews-band" aria-labelledby="home-reviews-heading">
      <div className="wrap">
        <div className="reviews-head">
          <div>
            <span className="section-kicker">Verified experiences</span>
            <h2 id="home-reviews-heading">Traveler Reviews</h2>
            <p>
              Honest feedback from real travellers managed directly through our admin panel.
            </p>
          </div>
          {reviews.length > 0 ? (
            <div className="reviews-summary-pill">
              <span className="reviews-stars" aria-hidden="true">
                ★★★★★
              </span>
              <strong>
                {(
                  reviews.reduce((sum, r) => sum + (r.rating || 5), 0) / reviews.length
                ).toFixed(1)}
              </strong>
              <span>
                ({reviews.length} {reviews.length === 1 ? 'review' : 'reviews'})
              </span>
            </div>
          ) : null}
        </div>

        {reviews.length > 0 ? (
          <>
            <div className="reviews-grid">
              {visible.map((r) => {
                const initial = (r.travelerName || 'T').charAt(0).toUpperCase()
                return (
                  <article className="home-review-card" key={r.id}>
                    <div className="home-review-top">
                      <span className="home-review-avatar" aria-hidden="true">
                        {initial}
                      </span>
                      <div>
                        <strong>{r.travelerName}</strong>
                        <span>{r.country || 'Nepal Traveller'}</span>
                      </div>
                    </div>
                    <p className="home-review-stars" aria-label={`${r.rating || 5} out of 5`}>
                      {'★'.repeat(r.rating || 5)}
                    </p>
                    {r.tripName ? <h3>{r.tripName}</h3> : null}
                    <p className="home-review-text">{r.text}</p>
                  </article>
                )
              })}
            </div>

            <div className="reviews-foot">
              <div className="reviews-nav">
                <button
                  type="button"
                  className="reviews-arrow"
                  onClick={() => setPage((p) => (p - 1 + pageCount) % pageCount)}
                  disabled={pageCount <= 1}
                  aria-label="Previous reviews"
                >
                  ‹
                </button>
                <div className="reviews-dots" aria-hidden="true">
                  {Array.from({ length: pageCount }).map((_, i) => (
                    <span key={i} className={i === page ? 'is-active' : undefined} />
                  ))}
                </div>
                <button
                  type="button"
                  className="reviews-arrow reviews-arrow--next"
                  onClick={() => setPage((p) => (p + 1) % pageCount)}
                  disabled={pageCount <= 1}
                  aria-label="Next reviews"
                >
                  ›
                </button>
              </div>
              <Link href="/about/reviews" className="text-link">
                More Reviews <span aria-hidden="true">→</span>
              </Link>
            </div>
          </>
        ) : (
          <div className="reviews-empty-card">
            <p>
              We publish only genuine traveller reviews after guests share feedback and agree to
              publication. Have you recently travelled with us?
            </p>
            <Link href="/about/reviews#leave-a-review" className="btn btn-outline">
              Share your experience
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}

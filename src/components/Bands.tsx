import Link from 'next/link'
import { Img } from './Img'
import { INQUIRY_HREF } from './nav'
import type { Media } from '@/payload-types'

type BandProps = {
  eyebrow?: string | null
  heading?: string | null
  text?: string | null
  buttonLabel?: string | null
  href?: string
}

/** Solid green band (design: "Your next story starts here"). */
export function StoryBand({ eyebrow, heading, text, buttonLabel, href = INQUIRY_HREF }: BandProps) {
  if (!heading) return null
  return (
    <section className="story-band" aria-label={heading}>
      <div className="wrap story-inner">
        <div>
          {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
          <h2>{heading}</h2>
          {text ? <p>{text}</p> : null}
        </div>
        <Link className="btn btn-light" href={href}>{buttonLabel || 'Talk to a Trip Planner'}&nbsp; →</Link>
      </div>
    </section>
  )
}

/** Closing call to action with a photo behind it. */
export function ContactBand({
  eyebrow = 'Start planning',
  heading = 'Have a place in mind?',
  text = 'Share a few details and we’ll help you shape the next step.',
  buttonLabel = 'Send an Inquiry',
  href = INQUIRY_HREF,
}: BandProps & { image?: Media | number | null }) {
  return (
    <section className="contact-band" aria-label={heading ?? 'Contact us'}>
      <div className="band-media">
        <img src="/footer-mountain-bg.webp" alt="Himalayan mountain landscape in Nepal" />
      </div>
      <div className="wrap story-inner">
        <div>
          {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
          <h2>{heading}</h2>
          {text ? <p>{text}</p> : null}
        </div>
        <Link className="btn btn-light" href={href}>{buttonLabel || 'Send an Inquiry'}&nbsp; ↗</Link>
      </div>
    </section>
  )
}

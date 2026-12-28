import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="wrap section narrow" style={{ textAlign: 'center' }}>
      <span className="section-kicker">Page not found</span>
      <h1 className="h2" style={{ margin: '12px 0' }}>This trail doesn’t go anywhere</h1>
      <p className="muted">The page may have moved, or the link may be mistyped.</p>
      <div className="hero-actions" style={{ justifyContent: 'center', marginTop: 24 }}>
        <Link className="btn" href="/find-a-trip">Find a trip</Link>
        <Link className="btn btn-outline" href="/">Go to the homepage</Link>
      </div>
    </section>
  )
}

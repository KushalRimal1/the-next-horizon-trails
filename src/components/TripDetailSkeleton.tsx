export function TripDetailSkeleton({ kind = 'treks' }: { kind?: 'treks' | 'tours' | 'helicopter-tours' }) {
  return (
    <div className="skeleton-pulse" aria-busy="true" aria-label="Loading journey details">
      <header className="hero page-hero" style={{ background: '#1c2822', minHeight: '420px', display: 'flex', alignItems: 'center' }}>
        <div className="wrap" style={{ width: '100%' }}>
          <div className="hero-inner">
            <div style={{ height: 18, width: 200, background: 'rgba(255,255,255,0.18)', borderRadius: 4 }} />
            <div style={{ height: 14, width: 130, marginTop: 18, background: 'rgba(255,255,255,0.14)', borderRadius: 4 }} />
            <div style={{ height: 42, width: '65%', maxWidth: 520, marginTop: 14, background: 'rgba(255,255,255,0.24)', borderRadius: 6 }} />
            <div style={{ height: 20, width: '85%', maxWidth: 640, marginTop: 14, background: 'rgba(255,255,255,0.14)', borderRadius: 4 }} />
            <div style={{ height: 44, width: 220, marginTop: 24, background: 'rgba(255,255,255,0.18)', borderRadius: 999 }} />
          </div>
        </div>
      </header>

      <div className="wrap">
        <dl className="facts" style={{ pointerEvents: 'none' }}>
          <div>
            <dt>Duration</dt>
            <dd style={{ color: 'var(--muted)', opacity: 0.6 }}>...</dd>
          </div>
          {kind !== 'helicopter-tours' ? (
            <>
              <div>
                <dt>Difficulty</dt>
                <dd style={{ color: 'var(--muted)', opacity: 0.6 }}>...</dd>
              </div>
              <div>
                <dt>Max altitude</dt>
                <dd style={{ color: 'var(--muted)', opacity: 0.6 }}>...</dd>
              </div>
              <div>
                <dt>Group size</dt>
                <dd style={{ color: 'var(--muted)', opacity: 0.6 }}>...</dd>
              </div>
            </>
          ) : (
            <div>
              <dt>Charter</dt>
              <dd style={{ color: 'var(--muted)', opacity: 0.6 }}>...</dd>
            </div>
          )}
          <div>
            <dt>Price</dt>
            <dd style={{ color: 'var(--muted)', opacity: 0.6 }}>...</dd>
          </div>
        </dl>
      </div>

      <nav className="tabs" style={{ pointerEvents: 'none', opacity: 0.7 }} aria-hidden="true">
        <div className="wrap">
          <ul>
            <li><a>Overview</a></li>
            <li><a>Itinerary</a></li>
            <li><a>Trip details</a></li>
            <li><a>Inclusions</a></li>
            <li><a>Cost and Date</a></li>
          </ul>
        </div>
      </nav>

      <div className="wrap detail-layout" style={{ marginTop: 32, opacity: 0.7 }}>
        <div className="detail-main">
          <div style={{ height: 28, width: 180, background: '#e2e8e0', borderRadius: 4, marginBottom: 16 }} />
          <div style={{ height: 16, width: '90%', background: '#eef2eb', borderRadius: 4, marginBottom: 10 }} />
          <div style={{ height: 16, width: '95%', background: '#eef2eb', borderRadius: 4, marginBottom: 10 }} />
          <div style={{ height: 16, width: '80%', background: '#eef2eb', borderRadius: 4, marginBottom: 24 }} />
        </div>
      </div>
    </div>
  )
}

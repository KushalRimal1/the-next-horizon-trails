'use client'

export function BrandLogo() {
  return (
    <div className="tnh-brand-logo" aria-label="The Next Horizon Trails">
      <img src="/apple-icon.png" alt="The Next Horizon Trails" className="tnh-brand-logo-img" />
      <div className="tnh-brand-logo-text">
        <strong>The Next Horizon</strong>
        <span>Trails · Admin Portal</span>
      </div>
    </div>
  )
}

export function BrandIcon() {
  return (
    <img
      src="/apple-icon.png"
      alt="The Next Horizon Trails"
      style={{
        width: 28,
        height: 28,
        borderRadius: '50%',
        objectFit: 'cover',
        display: 'block',
      }}
    />
  )
}

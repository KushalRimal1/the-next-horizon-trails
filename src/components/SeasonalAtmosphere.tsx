'use client'

import { useEffect, useMemo, useState } from 'react'

export type Season = 'winter' | 'spring' | 'monsoon' | 'autumn'

function getCurrentSeason(month: number): Season {
  // 0 = Jan ... 11 = Dec
  if (month === 11 || month === 0 || month === 1) return 'winter'
  if (month >= 2 && month <= 4) return 'spring'
  if (month >= 5 && month <= 7) return 'monsoon'
  return 'autumn'
}

type Particle = {
  id: number
  left: number
  size: number
  duration: number
  delay: number
  drift: number
  opacity: number
}

function makeParticles(count: number, minSize: number, maxSize: number, minDur: number, maxDur: number): Particle[] {
  const list: Particle[] = []
  for (let i = 0; i < count; i++) {
    // Deterministic pseudo-random spread so every particle feels organic and consistent
    const r1 = Math.sin(i * 12.9898 + 1.23) * 43758.5453
    const r2 = Math.sin(i * 78.233 + 4.56) * 43758.5453
    const r3 = Math.sin(i * 39.425 + 7.89) * 43758.5453
    const r4 = Math.sin(i * 93.989 + 2.34) * 43758.5453
    const r5 = Math.sin(i * 19.731 + 9.01) * 43758.5453
    const f = (n: number) => n - Math.floor(n)

    const left = f(r1) * 100
    const size = minSize + f(r2) * (maxSize - minSize)
    const duration = minDur + f(r3) * (maxDur - minDur)
    const delay = -f(r4) * maxDur
    const drift = (f(r5) - 0.5) * 90
    const opacity = 0.45 + f(r2) * 0.5

    list.push({ id: i, left, size, duration, delay, drift, opacity })
  }
  return list
}

export function SeasonalAtmosphere() {
  const [season, setSeason] = useState<Season | null>(null)

  useEffect(() => {
    setSeason(getCurrentSeason(new Date().getMonth()))
  }, [])

  const particles = useMemo(() => {
    if (!season) return []
    switch (season) {
      case 'winter':
        return makeParticles(44, 3, 7.5, 9, 18)
      case 'spring':
        return makeParticles(28, 6, 12, 11, 20)
      case 'monsoon':
        return makeParticles(52, 12, 24, 0.9, 1.55)
      case 'autumn':
        return makeParticles(26, 7, 13, 12, 22)
    }
  }, [season])

  if (!season) return null

  return (
    <div
      className={`seasonal-atmosphere seasonal-atmosphere--${season}`}
      aria-hidden="true"
      data-season={season}
    >
      {particles.map((p) => (
        <span
          key={p.id}
          className="seasonal-particle"
          style={
            {
              left: `${p.left}%`,
              width: season === 'monsoon' ? '1.5px' : `${p.size}px`,
              height: season === 'monsoon' ? `${p.size}px` : `${season === 'winter' ? p.size : p.size * 0.72}px`,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
              opacity: p.opacity,
              '--drift': `${p.drift}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  )
}

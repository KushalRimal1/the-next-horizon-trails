import type { ItineraryDayItem } from './ItineraryView'

export function ElevationProfile({
  title,
  days,
}: {
  title: string
  days: ItineraryDayItem[]
}) {
  const points = days
    .map((d) => {
      const alt = d.overnightAltitude ?? d.highestPointToday ?? null
      if (alt == null) return null
      const peak = d.highestPointToday && d.highestPointToday > alt ? d.highestPointToday : null
      const shortPlace = d.title
        .replace(/\(.*?\)/g, '')
        .replace(/^(Arrive in|Arrival in|Trek from|Drive from|Cross|Final Departure from|Departure from)\s+/i, '')
        .replace(/.*?\bto\s+/i, '')
        .replace(/\bvia\b.*/i, '')
        .trim()
        .slice(0, 14)
      return {
        day: String(d.day),
        label: shortPlace || `Day ${d.day}`,
        alt,
        peak,
      }
    })
    .filter((p): p is NonNullable<typeof p> => p !== null)

  if (points.length < 2) return null

  const maxDataAlt = Math.max(...points.map((p) => Math.max(p.alt, p.peak ?? 0)))
  const yMax = Math.ceil((maxDataAlt + 400) / 1000) * 1000
  const ySteps = Math.max(3, Math.round(yMax / 1000))

  const W = 820
  const H = 310
  const padL = 62
  const padR = 28
  const padT = 38
  const padB = 72
  const chartW = W - padL - padR
  const chartH = H - padT - padB

  const xFor = (i: number) =>
    points.length === 1 ? padL + chartW / 2 : padL + (i / (points.length - 1)) * chartW
  const yFor = (alt: number) => padT + chartH - (alt / yMax) * chartH

  const linePath = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'}${xFor(i).toFixed(1)},${yFor(p.alt).toFixed(1)}`)
    .join(' ')

  const areaPath = `${linePath} L${xFor(points.length - 1).toFixed(1)},${(padT + chartH).toFixed(1)} L${xFor(0).toFixed(1)},${(padT + chartH).toFixed(1)} Z`

  return (
    <div className="elevation-chart-card">
      <div className="elevation-chart-head">
        <h3>{title} - Elevation Profile</h3>
        <span>Max: {maxDataAlt.toLocaleString('en-US')} m</span>
      </div>
      <div className="elevation-chart-scroll">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="elevation-chart-svg"
          role="img"
          aria-label={`Elevation profile for ${title} up to ${maxDataAlt} meters`}
        >
          {/* Horizontal grid lines + Y-axis labels */}
          {Array.from({ length: ySteps + 1 }, (_, k) => {
            const val = k * 1000
            const y = yFor(val)
            return (
              <g key={val}>
                <line
                  x1={padL}
                  y1={y}
                  x2={W - padR}
                  y2={y}
                  stroke={k === 0 ? '#173f37' : '#e5ecea'}
                  strokeWidth={k === 0 ? 1.5 : 1}
                />
                <text
                  x={padL - 10}
                  y={y + 4}
                  textAnchor="end"
                  fontSize="11"
                  fontWeight="600"
                  fill="#5f6b65"
                >
                  {k === 0 ? '0' : `${k}k`}
                </text>
              </g>
            )
          })}
          {/* Y-axis line */}
          <line x1={padL} y1={padT} x2={padL} y2={padT + chartH} stroke="#173f37" strokeWidth="1.5" />
          <text
            x={16}
            y={padT + chartH / 2}
            transform={`rotate(-90 16 ${padT + chartH / 2})`}
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fill="#173f37"
          >
            Height in Meters
          </text>

          {/* Subtle shaded area under elevation line */}
          <path d={areaPath} fill="#1b6b7a" fillOpacity="0.08" />

          {/* Main elevation line */}
          <path d={linePath} fill="none" stroke="#12263a" strokeWidth="2.4" strokeLinejoin="round" />

          {/* Data points, optional peak spikes, labels */}
          {points.map((p, i) => {
            const cx = xFor(i)
            const cy = yFor(p.alt)
            const peakY = p.peak ? yFor(p.peak) : null
            return (
              <g key={`${p.day}-${i}`}>
                {peakY !== null ? (
                  <>
                    <line
                      x1={cx}
                      y1={cy}
                      x2={cx}
                      y2={peakY}
                      stroke="#b45f37"
                      strokeWidth="1.8"
                      strokeDasharray="3 2"
                    />
                    <circle cx={cx} cy={peakY} r="4" fill="#b45f37" />
                    <text
                      x={cx}
                      y={peakY - 9}
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="800"
                      fill="#b45f37"
                    >
                      {p.peak}m
                    </text>
                  </>
                ) : null}
                <circle cx={cx} cy={cy} r="4" fill="#1b6b7a" stroke="#fff" strokeWidth="1.5" />
                <text
                  x={cx}
                  y={peakY !== null ? cy + 16 : cy - 9}
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="700"
                  fill="#12263a"
                >
                  {p.alt}
                </text>
                {/* X-axis day number */}
                <text
                  x={cx}
                  y={padT + chartH + 16}
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="700"
                  fill="#173f37"
                >
                  D{p.day}
                </text>
                {/* X-axis angled stop label */}
                <text
                  x={cx}
                  y={padT + chartH + 28}
                  transform={`rotate(-32 ${cx} ${padT + chartH + 28})`}
                  textAnchor="end"
                  fontSize="9.5"
                  fill="#5f6b65"
                >
                  {p.label}
                </text>
              </g>
            )
          })}
        </svg>
      </div>
    </div>
  )
}

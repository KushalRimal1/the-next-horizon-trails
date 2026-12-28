import sharp from 'sharp'

/*
 * Original, code-drawn placeholder artwork for The Next Horizon.
 * These are NOT photographs. Each image is labelled "Placeholder" and should be
 * replaced with the company's own photos (see the README).
 */

export type Scene = 'peaks' | 'flags' | 'trek' | 'stupa' | 'temple' | 'lake' | 'jungle' | 'canyon' | 'heli'

export type ArtSpec = {
  label: string
  scene: Scene
  palette: [string, string, string] // sky: top, middle, horizon
  seed: number
  sun?: boolean
  stars?: boolean
}

const W = 1600
const H = 1000

const hex = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16))
const mix = (a: string, b: string, t: number) => {
  const A = hex(a)
  const B = hex(b)
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join('')
}
const clamp01 = (v: number) => Math.min(1, Math.max(0, v))

function rng(seed: number) {
  let s = (seed >>> 0) || 1
  return () => {
    s ^= s << 13
    s >>>= 0
    s ^= s >>> 17
    s ^= s << 5
    s >>>= 0
    return s / 4294967296
  }
}

/** Midpoint-displacement ridge heights, so peaks look natural rather than zig-zag. */
function fractal(r: () => number, levels: number, rough: number): number[] {
  let pts = [r(), r()]
  let scale = 0.6
  for (let l = 0; l < levels; l++) {
    const next: number[] = []
    for (let i = 0; i < pts.length - 1; i++) {
      next.push(pts[i], clamp01((pts[i] + pts[i + 1]) / 2 + (r() - 0.5) * scale))
    }
    next.push(pts[pts.length - 1])
    pts = next
    scale *= rough
  }
  return pts
}

function stupa(x: number, base: number, s: number, fill: string): string {
  return [
    `<rect x="${x - 78 * s}" y="${base - 30 * s}" width="${156 * s}" height="${30 * s}" fill="${fill}"/>`,
    `<path d="M${x - 72 * s},${base - 30 * s} C${x - 76 * s},${base - 135 * s} ${x + 76 * s},${base - 135 * s} ${x + 72 * s},${base - 30 * s} Z" fill="${fill}"/>`,
    `<rect x="${x - 34 * s}" y="${base - 152 * s}" width="${68 * s}" height="${24 * s}" fill="${fill}"/>`,
    `<rect x="${x - 5 * s}" y="${base - 232 * s}" width="${10 * s}" height="${82 * s}" fill="${fill}"/>`,
    `<circle cx="${x}" cy="${base - 242 * s}" r="${8 * s}" fill="#f2b45a"/>`,
  ].join('')
}

function pagoda(x: number, base: number, s: number, tiers: number, fill: string): string {
  let out = ''
  let y = base
  for (let i = 0; i < tiers; i++) {
    const w = (110 - i * 22) * s
    const bodyH = 26 * s
    const roofY = y - bodyH
    out += `<rect x="${x - w * 0.36}" y="${roofY}" width="${w * 0.72}" height="${bodyH}" fill="${fill}"/>`
    out += `<path d="M${x - w / 2 - 16 * s},${roofY} Q${x - w / 2},${roofY - 8 * s} ${x - w / 2 + 6 * s},${roofY - 16 * s} L${x + w / 2 - 6 * s},${roofY - 16 * s} Q${x + w / 2},${roofY - 8 * s} ${x + w / 2 + 16 * s},${roofY} Z" fill="${fill}"/>`
    y = roofY - 18 * s
  }
  out += `<rect x="${x - 4 * s}" y="${y - 40 * s}" width="${8 * s}" height="${40 * s}" fill="${fill}"/>`
  out += `<circle cx="${x}" cy="${y - 48 * s}" r="${4 * s}" fill="#f2b45a"/>`
  return out
}

function trekker(x: number, base: number, s: number, fill: string): string {
  return `<g transform="translate(${x} ${base}) scale(${s})" fill="${fill}">
    <circle cx="0" cy="-70" r="7"/>
    <path d="M-9,-60 L9,-60 L8,-28 L5,-28 L4,0 L1,0 L0,-24 L-1,0 L-4,0 L-5,-28 L-8,-28 Z"/>
    <rect x="-17" y="-60" width="9" height="26" rx="3"/>
    <line x1="-10" y1="-52" x2="-17" y2="-2" stroke="${fill}" stroke-width="2.4"/>
  </g>`
}

function helicopter(x: number, y: number, s: number): string {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-4" y="-50" width="8" height="10" fill="#111827"/>
    <ellipse cx="0" cy="-46" rx="130" ry="3" fill="#111827" opacity="0.85"/>
    <ellipse cx="0" cy="0" rx="48" ry="27" fill="#1b2438"/>
    <ellipse cx="-14" cy="-4" rx="22" ry="13" fill="#9cc3e6" opacity="0.6"/>
    <path d="M34,-6 L112,-11 L114,-3 L34,6 Z" fill="#1b2438"/>
    <path d="M106,-16 L122,-42 L127,-40 L116,-12 Z" fill="#1b2438"/>
    <rect x="-42" y="30" width="84" height="4" rx="2" fill="#111827"/>
    <rect x="-20" y="16" width="4" height="16" fill="#111827"/>
    <rect x="16" y="16" width="4" height="16" fill="#111827"/>
  </g>`
}

export async function placeholderArt(spec: ArtSpec): Promise<Buffer> {
  const r = rng(spec.seed)
  const [top, mid, horizon] = spec.palette
  const defs: string[] = []
  const body: string[] = []
  let gid = 0

  defs.push(`<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="${top}"/><stop offset="0.6" stop-color="${mid}"/><stop offset="1" stop-color="${horizon}"/></linearGradient>`)
  defs.push(`<radialGradient id="sun"><stop offset="0" stop-color="#fff7de"/><stop offset="0.22" stop-color="#ffd58e" stop-opacity="0.95"/><stop offset="1" stop-color="#ffb35c" stop-opacity="0"/></radialGradient>`)
  defs.push(`<linearGradient id="haze" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mix(mid, '#ffffff', 0.5)}" stop-opacity="0"/><stop offset="0.6" stop-color="${mix(mid, '#ffffff', 0.5)}" stop-opacity="0.12"/><stop offset="1" stop-color="${mix(horizon, '#ffffff', 0.4)}" stop-opacity="0.4"/></linearGradient>`)
  defs.push(`<radialGradient id="vig" cx="0.5" cy="0.5" r="0.78"><stop offset="0.62" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.4"/></radialGradient>`)
  defs.push(`<filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter>`)

  /** A ridgeline with a vertical gradient so peaks read as snow-capped and bases as rock. */
  const layer = (base: number, amp: number, color: string, snow: number, seed: number, rough = 0.55): string => {
    const id = `lg${gid++}`
    const h = fractal(rng(seed), 6, rough).map((v) => Math.pow(v, 1.15))
    const n = h.length
    let top = H
    const pts = h.map((v, i) => {
      const x = (W * i) / (n - 1)
      const y = base - v * amp
      top = Math.min(top, y)
      return `${x.toFixed(1)},${y.toFixed(1)}`
    })
    defs.push(`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${mix(color, '#f6f8fc', snow)}"/>
      <stop offset="${(0.05 + (1 - snow) * 0.2).toFixed(2)}" stop-color="${color}"/>
      <stop offset="1" stop-color="${mix(color, '#000000', 0.3)}"/></linearGradient>`)
    return `<path d="M0,${H} L${pts.join(' L')} L${W},${H} Z" fill="url(#${id})"/>`
  }

  const hazeBand = `<rect width="${W}" height="${H}" fill="url(#haze)"/>`

  // Sky details
  body.push(`<rect width="${W}" height="${H}" fill="url(#sky)"/>`)
  if (spec.stars) {
    for (let i = 0; i < 110; i++) {
      body.push(`<circle cx="${(r() * W).toFixed(0)}" cy="${(r() * H * 0.5).toFixed(0)}" r="${(0.6 + r() * 1.4).toFixed(2)}" fill="#ffffff" opacity="${(0.3 + r() * 0.6).toFixed(2)}"/>`)
    }
  }
  if (spec.sun) body.push(`<circle cx="${(480 + r() * 640).toFixed(0)}" cy="440" r="300" fill="url(#sun)"/>`)

  // Mountain range: far, middle, near, with atmospheric haze between
  const farC = mix(mid, '#f3f1ff', 0.42)
  const midC = mix(mid, horizon, 0.5)
  const nearC = mix(horizon, '#0b0f1a', 0.3)
  const rangeParts: string[] = []
  const s = spec.seed
  const mountains = (opts: { far?: boolean; lakeLevel?: boolean } = {}) => {
    const p: string[] = []
    p.push(layer(580, 470, farC, 0.95, s + 1, 0.62))
    p.push(hazeBand)
    p.push(layer(670, 330, midC, 0.45, s + 2, 0.6))
    if (!opts.far) p.push(layer(790, 170, nearC, 0.12, s + 3, 0.55))
    return p.join('')
  }

  switch (spec.scene) {
    case 'peaks': {
      body.push(`<g id="range">${mountains()}</g>`)
      break
    }
    case 'flags': {
      body.push(`<g id="range">${mountains()}</g>`)
      const strings: [number, number, number, number, number][] = [
        [-20, 160, 800, 90, 220],
        [800, 90, 1620, 170, 260],
      ]
      const colors = ['#2f6fb5', '#f5f5f5', '#c8372d', '#3c9a5f', '#f2c230']
      strings.forEach(([x1, y1, x2, y2, sag], si) => {
        const cx = (x1 + x2) / 2
        const cy = (y1 + y2) / 2 + sag
        body.push(`<path d="M${x1},${y1} Q${cx},${cy} ${x2},${y2}" stroke="#1d2236" stroke-width="2.5" fill="none" opacity="0.8"/>`)
        for (let i = 1; i < 26; i++) {
          const t = i / 26
          const px = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * cx + t * t * x2
          const py = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * cy + t * t * y2
          body.push(`<rect x="${(px - 8).toFixed(1)}" y="${(py + 2).toFixed(1)}" width="16" height="22" fill="${colors[(i + si) % colors.length]}" opacity="0.92"/>`)
        }
      })
      break
    }
    case 'trek': {
      body.push(`<g id="range">${mountains()}</g>`)
      body.push(layer(820, 120, '#2a2f44', 0, s + 4, 0.5))
      const shadow = '#171c2e'
      body.push(trekker(520, 850, 1.5, shadow), trekker(575, 848, 1.4, shadow), trekker(630, 852, 1.45, shadow))
      break
    }
    case 'stupa': {
      body.push(`<g id="range">${mountains()}</g>`)
      body.push(`<rect x="0" y="790" width="${W}" height="${H - 790}" fill="#2b2238"/>`)
      body.push(`<path d="M0,800 Q400,760 800,790 T1600,780 L1600,1000 L0,1000Z" fill="#241c30"/>`)
      body.push(stupa(800, 800, 1.5, '#1d1a2c'))
      body.push(pagoda(430, 800, 0.9, 4, '#1d1a2c'), pagoda(1200, 800, 0.85, 4, '#1d1a2c'))
      break
    }
    case 'temple': {
      body.push(layer(560, 150, farC, 0.2, s + 5, 0.6))
      body.push(hazeBand)
      body.push(`<rect x="0" y="760" width="${W}" height="${H - 760}" fill="#3d4a2e"/>`)
      body.push(`<path d="M0,770 Q800,730 1600,775 L1600,1000 L0,1000Z" fill="#33401f"/>`)
      const tree = (x: number, y: number, rx: number, ry: number) =>
        `<rect x="${x - 4}" y="${y}" width="8" height="${70 * (ry / 60)}" fill="#2a2013"/><ellipse cx="${x}" cy="${y - 20}" rx="${rx}" ry="${ry}" fill="#2f4a26"/>`
      body.push(tree(250, 780, 60, 70), tree(1420, 790, 70, 82), tree(1520, 820, 46, 52))
      body.push(pagoda(860, 790, 1.35, 3, '#7a4a2a'))
      body.push(`<rect x="1150" y="560" width="18" height="230" fill="#c4a35a"/><rect x="1138" y="548" width="42" height="16" fill="#c4a35a"/><rect x="1132" y="530" width="54" height="12" fill="#c4a35a"/>`)
      break
    }
    case 'lake': {
      body.push(`<g id="range">${mountains()}</g>`)
      body.push(`<clipPath id="lakeclip"><rect x="0" y="760" width="${W}" height="${H - 760}"/></clipPath>`)
      defs.push(`<linearGradient id="water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4f7ea6"/><stop offset="1" stop-color="#1d3f5c"/></linearGradient>`)
      body.push(`<rect x="0" y="760" width="${W}" height="${H - 760}" fill="url(#water)"/>`)
      body.push(`<use href="#range" transform="translate(0 1520) scale(1 -1)" opacity="0.45" clip-path="url(#lakeclip)"/>`)
      body.push(`<path d="M0,760 Q500,752 900,764 T1600,758" stroke="#d9e7f2" stroke-width="2" fill="none" opacity="0.6"/>`)
      break
    }
    case 'jungle': {
      body.push(layer(560, 120, farC, 0, s + 6, 0.6))
      body.push(hazeBand)
      body.push(`<path d="M0,700 Q400,680 800,705 T1600,690 L1600,735 Q1200,722 800,740 T0,730Z" fill="#7d9aa0" opacity="0.9"/>`)
      body.push(`<rect x="0" y="735" width="${W}" height="${H - 735}" fill="#2c4a25"/>`)
      const cols = ['#1f3d1d', '#24472a', '#1a331b', '#2f5530']
      for (let x = -20; x < W + 40; x += 22) {
        const hgt = 80 + r() * 110
        const rx = 36 + r() * 26
        const ry = 52 + r() * 40
        const by = 820 + r() * 60
        body.push(`<rect x="${x - 3}" y="${by - hgt * 0.4}" width="6" height="${hgt * 0.4}" fill="#1a1510"/><ellipse cx="${x}" cy="${by - hgt * 0.55}" rx="${rx}" ry="${ry}" fill="${cols[Math.floor(r() * cols.length)]}"/>`)
      }
      body.push(`<rect x="0" y="900" width="${W}" height="100" fill="#8fa98a" opacity="0.12"/>`)
      break
    }
    case 'canyon': {
      body.push(layer(440, 220, farC, 0.8, s + 7, 0.55))
      body.push(hazeBand)
      const bands = ['#d08c5a', '#b35f3b', '#c77a4a', '#9c4a31', '#8a3d2a']
      for (let k = 0; k < 5; k++) {
        const y0 = 520 + k * 100
        const wave = (y: number) => `M0,${y} Q400,${y - 36} 800,${y} T1600,${y}`
        body.push(`<path d="${wave(y0)} L1600,${y0 + 110} Q1200,${y0 + 74} 800,${y0 + 110} T0,${y0 + 110} Z" fill="${bands[k]}"/>`)
      }
      body.push(`<path d="M930,612 h18 v-20 h18 v20 h14 v-26 h16 v26 h18 v-14 h16 v14 h14 v18 h-132Z" fill="#f4ede0"/>`)
      break
    }
    case 'heli': {
      body.push(`<g id="range">${mountains()}</g>`)
      body.push(helicopter(1080, 250, 1.35))
      break
    }
  }

  // Finishing: vignette and film grain
  body.push(`<rect width="${W}" height="${H}" fill="url(#vig)"/>`)
  body.push(`<rect width="${W}" height="${H}" fill="#000" filter="url(#grain)" opacity="0.07"/>`)

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><defs>${defs.join('')}</defs>${body.join('')}</svg>`
  return sharp(Buffer.from(svg)).jpeg({ quality: 84, progressive: true, mozjpeg: true }).toBuffer()
}

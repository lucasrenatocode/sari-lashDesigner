import type { ReactNode } from 'react'

/** Gerador pseudo-aleatório determinístico (o cenário é sempre o mesmo). */
export function rng(seed: number) {
  let a = seed >>> 0
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/**
 * Camada de parallax. O <g> externo recebe o deslocamento de scroll,
 * o interno o deslocamento do mouse. `data-depth` é lido pelo Hero.
 */
export function Layer({ depth, children, className = '' }: { depth: number; children: ReactNode; className?: string }) {
  return (
    <g className={`plx-scroll ${className}`} data-depth={depth}>
      <g className="plx-mouse" data-depth={depth}>
        {children}
      </g>
    </g>
  )
}

/** Cogumelo gigante. Origem (x, y) = base do pé. */
export function Mushroom({
  x,
  y,
  s = 1,
  tone = 'plum',
  rotate = 0,
  uid,
}: {
  x: number
  y: number
  s?: number
  tone?: 'plum' | 'blue'
  rotate?: number
  uid: string
}) {
  const r = rng(Math.round(x * 7 + y * 3))
  const spots = Array.from({ length: 9 }, () => {
    const a = r() * Math.PI
    const rr = 30 + r() * 120
    return { cx: Math.cos(a) * rr * -1 + 0, cy: -Math.sin(a) * rr * 0.5 - 120, r: 5 + r() * 12 }
  })
  const cap = tone === 'plum' ? `url(#${uid}-capPlum)` : `url(#${uid}-capBlue)`
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${s})`}>
      <ellipse cx="0" cy="4" rx="70" ry="9" fill="#000" opacity=".35" />
      {/* pé */}
      <path d="M-26 0 C-18 -60 -22 -110 -34 -150 L34 -150 C24 -110 22 -60 28 0 Z" fill={`url(#${uid}-stem)`} />
      <path d="M-22 -92 C-4 -86 14 -86 24 -92" stroke="#bfae8f" strokeWidth="2" fill="none" opacity=".5" />
      {/* lamelas */}
      <ellipse cx="0" cy="-150" rx="150" ry="26" fill="#2a1219" />
      <g stroke="#d9bc7e" strokeWidth="1" opacity=".35">
        {Array.from({ length: 22 }, (_, i) => {
          const t = (i / 21) * 2 - 1
          return <line key={i} x1={t * 20} y1={-148} x2={t * 146} y2={-150 + Math.abs(t) * 3} />
        })}
      </g>
      {/* chapéu */}
      <path d="M-160 -150 C-160 -250 -80 -300 0 -300 C80 -300 160 -250 160 -150 C110 -168 -110 -168 -160 -150 Z" fill={cap} />
      <path d="M-140 -178 C-130 -236 -78 -276 -10 -286" stroke="#f1dca0" strokeWidth="3" fill="none" opacity=".45" strokeLinecap="round" />
      <g fill="#f6eed9" opacity=".92">
        {spots.map((p, i) => (
          <ellipse key={i} cx={p.cx} cy={p.cy} rx={p.r} ry={p.r * 0.7} />
        ))}
      </g>
    </g>
  )
}

/** Flor-sino fantástica. Origem = base do caule. */
export function Flower({
  x,
  y,
  h = 260,
  s = 1,
  lean = 0,
  delay = 0,
  accent = '#b5475a',
  uid,
}: {
  x: number
  y: number
  h?: number
  s?: number
  lean?: number
  delay?: number
  accent?: string
  uid: string
}) {
  const topX = lean
  const topY = -h
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g className="sway" style={{ animationDelay: `${delay}s` }}>
        <path
          d={`M0 0 C ${lean * 0.1} ${-h * 0.35}, ${lean * 0.9} ${-h * 0.6}, ${topX} ${topY}`}
          stroke="#2f6a4c"
          strokeWidth="6"
          fill="none"
          strokeLinecap="round"
        />
        <path d={`M${lean * 0.25} ${-h * 0.3} C ${-50} ${-h * 0.4}, ${-70} ${-h * 0.3}, ${-84} ${-h * 0.18} C ${-50} ${-h * 0.2}, ${-20} ${-h * 0.22}, ${lean * 0.25} ${-h * 0.3} Z`} fill="#2c7050" />
        <path d={`M${lean * 0.5} ${-h * 0.5} C ${60} ${-h * 0.58}, ${84} ${-h * 0.5}, ${96} ${-h * 0.38} C ${60} ${-h * 0.4}, ${30} ${-h * 0.42}, ${lean * 0.5} ${-h * 0.5} Z`} fill="#256046" />
        <g transform={`translate(${topX} ${topY})`}>
          <g fill={`url(#${uid}-petal)`} stroke="#f1dca0" strokeWidth=".8" strokeOpacity=".5">
            {[-60, -30, 0, 30, 60].map((a) => (
              <path key={a} d="M0 0 C -26 -18, -22 -58, 0 -74 C 22 -58, 26 -18, 0 0 Z" transform={`rotate(${a})`} />
            ))}
          </g>
          <circle r="7" fill="#f1dca0" />
          <circle r="16" fill="#f1dca0" opacity=".22" />
          <path d="M0 0 L0 -40" stroke={accent} strokeWidth="1.4" opacity=".8" />
        </g>
      </g>
    </g>
  )
}

/** Carta de baralho em pé – guarda do jardim. Origem = base central. */
export function GuardCard({
  x,
  y,
  suit,
  rotate = 0,
  s = 1,
}: {
  x: number
  y: number
  suit: 'spade' | 'heart' | 'diamond' | 'club'
  rotate?: number
  s?: number
}) {
  const red = suit === 'heart' || suit === 'diamond'
  const ink = red ? '#9a2f45' : '#1c2b26'
  const pip = {
    spade: 'M0 -16 C 16 -2, 18 10, 8 12 C 4 12, 1 10, 0 8 C 1 14, 3 18, 8 20 L-8 20 C -3 18, -1 14, 0 8 C -1 10, -4 12, -8 12 C -18 10, -16 -2, 0 -16 Z',
    heart: 'M0 18 C -22 2, -16 -14, -6 -14 C -2 -14, 0 -10, 0 -8 C 0 -10, 2 -14, 6 -14 C 16 -14, 22 2, 0 18 Z',
    diamond: 'M0 -20 L 14 0 L 0 20 L -14 0 Z',
    club: 'M0 -16 C -10 -16, -10 -2, 0 -2 C -10 -4, -18 6, -10 12 C -5 15, -1 11, 0 8 C -1 14, -3 18, -6 20 L 6 20 C 3 18, 1 14, 0 8 C 1 11, 5 15, 10 12 C 18 6, 10 -4, 0 -2 C 10 -2, 10 -16, 0 -16 Z',
  }[suit]
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${s})`}>
      <ellipse cx="0" cy="2" rx="46" ry="6" fill="#000" opacity=".35" />
      <rect x="-42" y="-150" width="84" height="150" rx="7" fill="#f3ead8" stroke="#c9a45c" strokeWidth="2.4" />
      <rect x="-35" y="-143" width="70" height="136" rx="4" fill="none" stroke="#c9a45c" strokeWidth=".7" opacity=".7" />
      <g fill={ink}>
        <g transform="translate(0 -75) scale(1.7)">
          <path d={pip} />
        </g>
        <g transform="translate(-23 -126) scale(.42)">
          <path d={pip} />
        </g>
        <g transform="translate(23 -24) rotate(180) scale(.42)">
          <path d={pip} />
        </g>
      </g>
    </g>
  )
}

/** Gradientes compartilhados pelos elementos acima. Renderize UMA vez por <svg>. */
export function SceneDefs({ uid }: { uid: string }) {
  return (
    <defs>
      <linearGradient id={`${uid}-stem`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#cdbfa0" />
        <stop offset=".5" stopColor="#f6efde" />
        <stop offset="1" stopColor="#bfae8f" />
      </linearGradient>
      <radialGradient id={`${uid}-capPlum`} cx=".4" cy=".25" r=".95">
        <stop offset="0" stopColor="#9a3a52" />
        <stop offset=".6" stopColor="#6e2236" />
        <stop offset="1" stopColor="#35101c" />
      </radialGradient>
      <radialGradient id={`${uid}-capBlue`} cx=".4" cy=".25" r=".95">
        <stop offset="0" stopColor="#7d9ea8" />
        <stop offset=".6" stopColor="#4b6d78" />
        <stop offset="1" stopColor="#1f3841" />
      </radialGradient>
      <linearGradient id={`${uid}-petal`} x1="0" y1="1" x2="0" y2="0">
        <stop offset="0" stopColor="#d9bc7e" />
        <stop offset=".55" stopColor="#d9708a" />
        <stop offset="1" stopColor="#8d3045" />
      </linearGradient>
    </defs>
  )
}

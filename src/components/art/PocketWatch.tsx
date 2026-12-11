import { forwardRef } from 'react'

type Props = {
  /** Largura em px do SVG. Se omitido, preenche o contêiner. */
  size?: number
  className?: string
  /** Mostra a corrente caindo abaixo do relógio. */
  chain?: boolean
  /** Ponteiros giram sozinhos (CSS). Desativado automaticamente com movimento reduzido. */
  ticking?: boolean
  /** Hora inicial exibida (graus) – usado quando não há animação. */
  hourAngle?: number
  minuteAngle?: number
}

const ROMAN = ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI']

/**
 * Relógio de bolso desenhado em SVG. Os ponteiros têm as classes
 * `.pw-hour` e `.pw-minute` para que o GSAP possa girá-los (scroll, hero etc.).
 */
export const PocketWatch = forwardRef<SVGSVGElement, Props>(function PocketWatch(
  { size, className, chain = false, ticking = false, hourAngle = 300, minuteAngle = 60 },
  ref,
) {
  return (
    <svg
      ref={ref}
      className={`pw ${ticking ? 'pw--ticking' : ''} ${className ?? ''}`}
      viewBox={chain ? '0 -40 200 330' : '0 0 200 200'}
      width={size}
      height={size ? (chain ? size * 1.65 : size) : undefined}
      role="img"
      aria-label="Relógio de bolso"
    >
      <defs>
        <linearGradient id="pw-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f1dca0" />
          <stop offset=".45" stopColor="#c9a45c" />
          <stop offset="1" stopColor="#8a6a2e" />
        </linearGradient>
        <radialGradient id="pw-face" cx=".4" cy=".35" r=".8">
          <stop offset="0" stopColor="#fffaf0" />
          <stop offset="1" stopColor="#eadfc4" />
        </radialGradient>
      </defs>

      {chain && (
        <g fill="none" stroke="url(#pw-gold)" strokeWidth="3.2" strokeLinecap="round">
          <path d="M100 -30 C 100 -38, 100 -38, 100 -38" />
          <path d="M100 -38 V 4" strokeDasharray="1 6" strokeWidth="5" />
          <path d="M100 150 C 70 190, 140 220, 104 270" strokeDasharray="1 6" strokeWidth="5" />
        </g>
      )}

      {/* coroa e argola */}
      <rect x="90" y="2" width="20" height="14" rx="4" fill="url(#pw-gold)" />
      <circle cx="100" cy="-4" r="9" fill="none" stroke="url(#pw-gold)" strokeWidth="4" />

      {/* caixa */}
      <circle cx="100" cy="100" r="86" fill="url(#pw-gold)" />
      <circle cx="100" cy="100" r="78" fill="#7a5a26" opacity=".55" />
      <circle cx="100" cy="100" r="74" fill="url(#pw-face)" />
      <circle cx="100" cy="100" r="74" fill="none" stroke="#b08d4a" strokeWidth="1.2" />
      <circle cx="100" cy="100" r="58" fill="none" stroke="#b08d4a" strokeWidth=".6" opacity=".7" />

      {/* minutos */}
      <g stroke="#6b5126" strokeLinecap="round">
        {Array.from({ length: 60 }, (_, i) => {
          const major = i % 5 === 0
          return (
            <line
              key={i}
              x1="100"
              y1={major ? 28 : 29.5}
              x2="100"
              y2={major ? 34 : 32}
              strokeWidth={major ? 1.6 : 0.6}
              transform={`rotate(${i * 6} 100 100)`}
            />
          )
        })}
      </g>

      {/* algarismos romanos */}
      <g
        fontFamily="'Bodoni Moda', serif"
        fontSize="11"
        fontWeight="600"
        fill="#3b2a14"
        textAnchor="middle"
        dominantBaseline="central"
      >
        {ROMAN.map((n, i) => {
          const a = ((i * 30 - 90) * Math.PI) / 180
          return (
            <text key={n} x={100 + Math.cos(a) * 46} y={100 + Math.sin(a) * 46}>
              {n}
            </text>
          )
        })}
      </g>

      {/* ponteiros */}
      <g className="pw-hour" style={{ transformOrigin: '100px 100px', transform: `rotate(${hourAngle}deg)` }}>
        <path d="M100 100 L100 56" stroke="#2b1d0e" strokeWidth="4" strokeLinecap="round" />
        <path d="M100 52 l5 9 -5 4 -5 -4 z" fill="#2b1d0e" />
      </g>
      <g className="pw-minute" style={{ transformOrigin: '100px 100px', transform: `rotate(${minuteAngle}deg)` }}>
        <path d="M100 108 L100 38" stroke="#2b1d0e" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M100 32 l3.4 7 -3.4 3 -3.4 -3 z" fill="#2b1d0e" />
      </g>
      <circle cx="100" cy="100" r="4.6" fill="url(#pw-gold)" stroke="#2b1d0e" strokeWidth="1" />

      {/* reflexo */}
      <path d="M44 70 A64 64 0 0 1 98 36" stroke="#fff" strokeWidth="3" fill="none" opacity=".35" strokeLinecap="round" />
    </svg>
  )
})

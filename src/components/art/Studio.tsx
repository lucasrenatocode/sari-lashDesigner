import type { CSSProperties, SVGProps } from 'react'
import { BowIcon } from './Ornaments'

/**
 * Decorações inspiradas no estúdio da Sari: laços pretos de cetim espalhados pela parede,
 * rosas vermelhas, moldura dourada com silhueta, chapéu, placas e castelo.
 * Todas as ilustrações são desenhos originais em SVG.
 */
type P = SVGProps<SVGSVGElement>

export const Rose = ({ uid = 'rose', ...p }: P & { uid?: string }) => (
  <svg viewBox="0 0 100 100" aria-hidden="true" {...p}>
    <defs>
      <radialGradient id={`${uid}-g`} cx=".4" cy=".35" r=".8">
        <stop offset="0" stopColor="#e0425a" />
        <stop offset=".55" stopColor="#b3213a" />
        <stop offset="1" stopColor="#5e0b1c" />
      </radialGradient>
    </defs>
    <circle cx="50" cy="52" r="42" fill={`url(#${uid}-g)`} />
    <path
      d="M50 54 C38 54 35 40 47 36 C61 32 70 47 62 59 C53 72 33 68 30 51 C27 33 43 20 60 22 C79 25 88 46 79 64"
      fill="none"
      stroke="#3a0612"
      strokeWidth="3"
      strokeLinecap="round"
      opacity=".75"
    />
    <path d="M24 40 C30 24 48 16 64 20" fill="none" stroke="#f08a9a" strokeWidth="2.4" strokeLinecap="round" opacity=".55" />
    <path d="M70 74 C60 84 44 86 32 78" fill="none" stroke="#2a040c" strokeWidth="2.6" strokeLinecap="round" opacity=".5" />
  </svg>
)

const Leaf = ({ x, y, r, s = 1 }: { x: number; y: number; r: number; s?: number }) => (
  <path
    d="M0 0 C10 -13 28 -13 36 0 C28 13 10 13 0 0 Z"
    fill="#140a0c"
    transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}
  />
)

/** Ramo de rosas com folhas pretas, como o da parede do estúdio. */
export const RoseVine = ({ uid = 'rv', ...p }: P & { uid?: string }) => (
  <svg viewBox="0 0 340 150" aria-hidden="true" {...p}>
    <path d="M0 120 C60 40 120 140 190 78 S300 50 340 14" fill="none" stroke="#140a0c" strokeWidth="3.2" strokeLinecap="round" />
    <Leaf x={40} y={86} r={-60} />
    <Leaf x={100} y={104} r={50} s={0.9} />
    <Leaf x={150} y={96} r={-30} />
    <Leaf x={230} y={62} r={-50} s={1.1} />
    <Leaf x={290} y={40} r={30} s={0.9} />
    <Rose x={64} y={52} width={46} height={46} uid={`${uid}-1`} />
    <Rose x={168} y={52} width={56} height={56} uid={`${uid}-2`} />
    <Rose x={262} y={8} width={42} height={42} uid={`${uid}-3`} />
  </svg>
)

export const Butterfly = (p: P) => (
  <svg viewBox="0 0 60 44" aria-hidden="true" {...p}>
    <path
      d="M30 22 C22 4 4 2 3 14 C2 24 14 28 27 24 C14 28 12 40 20 41 C26 42 29 32 30 26 C31 32 34 42 40 41 C48 40 46 28 33 24 C46 28 58 24 57 14 C56 2 38 4 30 22 Z"
      fill="#140a0c"
    />
    <path d="M30 20 V30" stroke="#140a0c" strokeWidth="2" strokeLinecap="round" />
  </svg>
)

export const CrownIcon = (p: P) => (
  <svg viewBox="0 0 90 56" aria-hidden="true" {...p}>
    <defs>
      <linearGradient id="crown-g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#f1dca0" />
        <stop offset=".55" stopColor="#c9a45c" />
        <stop offset="1" stopColor="#8a6a2e" />
      </linearGradient>
    </defs>
    <path d="M6 46 L2 14 L24 30 L45 4 L66 30 L88 14 L84 46 Z" fill="url(#crown-g)" />
    <rect x="6" y="46" width="78" height="7" rx="2" fill="url(#crown-g)" />
    <circle cx="2" cy="12" r="3.5" fill="#f1dca0" />
    <circle cx="45" cy="3" r="3.5" fill="#f1dca0" />
    <circle cx="88" cy="12" r="3.5" fill="#f1dca0" />
  </svg>
)

/** Moldura oval dourada com silhueta de menina de vestido rodado e laço no cabelo. */
export const GildedFrame = ({ uid = 'gf', ...p }: P & { uid?: string }) => (
  <svg viewBox="0 0 220 290" aria-hidden="true" {...p}>
    <defs>
      <linearGradient id={`${uid}-g`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#f6e4ae" />
        <stop offset=".45" stopColor="#c9a45c" />
        <stop offset="1" stopColor="#7d5c25" />
      </linearGradient>
    </defs>
    <ellipse cx="110" cy="146" rx="96" ry="128" fill="none" stroke={`url(#${uid}-g)`} strokeWidth="14" />
    <ellipse cx="110" cy="146" rx="84" ry="116" fill="#f8e9de" stroke={`url(#${uid}-g)`} strokeWidth="3" />
    <ellipse cx="110" cy="146" rx="105" ry="137" fill="none" stroke={`url(#${uid}-g)`} strokeWidth="2" strokeDasharray="2 7" strokeLinecap="round" />
    <path d="M110 6 C94 -2 82 12 92 22 C100 30 110 22 110 22 C110 22 120 30 128 22 C138 12 126 -2 110 6 Z" fill={`url(#${uid}-g)`} />
    <path d="M110 286 C94 294 82 280 92 270 C100 262 110 270 110 270 C110 270 120 262 128 270 C138 280 126 294 110 286 Z" fill={`url(#${uid}-g)`} />
    {/* silhueta */}
    <g fill="#140a0c">
      <circle cx="108" cy="98" r="15" />
      <path d="M94 96 C86 120 88 146 98 154 L104 118 Z" />
      <path d="M100 112 C98 126 100 134 96 146 C86 164 70 196 62 220 Q110 238 158 220 C150 196 134 164 124 146 C120 134 122 126 118 112 Z" />
      <path d="M121 122 C132 122 142 114 150 106 L152 112 C144 122 132 132 121 134 Z" />
    </g>
    <path d="M110 84 l-9 -6 q-5 -2 -4 4 q3 6 13 5 Z M110 84 l9 -6 q5 -2 4 4 q-3 6 -13 5 Z" fill="#140a0c" />
    <g transform="translate(156 98) scale(.5)">
      <Butterfly />
    </g>
  </svg>
)

/** Sorriso e olhos dourados num fundo preto, dentro de moldura dourada. */
export const GrinFrame = ({ uid = 'gr', ...p }: P & { uid?: string }) => (
  <svg viewBox="0 0 200 200" aria-hidden="true" {...p}>
    <defs>
      <linearGradient id={`${uid}-g`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#f6e4ae" />
        <stop offset=".5" stopColor="#c9a45c" />
        <stop offset="1" stopColor="#7d5c25" />
      </linearGradient>
    </defs>
    <circle cx="100" cy="100" r="92" fill="none" stroke={`url(#${uid}-g)`} strokeWidth="12" />
    <circle cx="100" cy="100" r="82" fill="#140a0c" stroke={`url(#${uid}-g)`} strokeWidth="2" />
    <path d="M56 52 L66 74 L76 54 Z M144 52 L134 74 L124 54 Z" fill="#26131a" stroke="#c9a45c" strokeOpacity=".5" />
    <path d="M60 94 Q76 80 92 94 Q76 100 60 94 Z M108 94 Q124 80 140 94 Q124 100 108 94 Z" fill="#e3c98d" />
    <path d="M44 112 Q100 190 156 112 Q100 148 44 112 Z" fill="#f8e9de" />
    <path d="M62 124 V138 M76 130 V146 M90 134 V150 M104 135 V151 M118 134 V150 M132 130 V146 M144 124 V138" stroke="#140a0c" strokeWidth="2" />
  </svg>
)

export const TopHat = ({ uid = 'th', ...p }: P & { uid?: string }) => (
  <svg viewBox="0 0 150 130" aria-hidden="true" {...p}>
    <defs>
      <linearGradient id={`${uid}-g`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#0b0708" />
        <stop offset=".35" stopColor="#3a3236" />
        <stop offset="1" stopColor="#0b0708" />
      </linearGradient>
    </defs>
    <path d="M32 18 L118 18 L124 92 L26 92 Z" fill={`url(#${uid}-g)`} />
    <ellipse cx="75" cy="18" rx="43" ry="7" fill="#26202a" />
    <path d="M26 78 L124 78 L125 94 L25 94 Z" fill="#8e1a2e" />
    <ellipse cx="75" cy="98" rx="68" ry="14" fill="#0b0708" />
    <g transform="rotate(-8 95 82)">
      <rect x="82" y="66" width="34" height="22" rx="2" fill="#f8e9de" stroke="#c9a45c" />
      <text x="99" y="82" textAnchor="middle" fontSize="12" fontFamily="serif" fill="#8e1a2e">
        10/6
      </text>
    </g>
  </svg>
)

/** Duas placas douradas apontando caminhos, em um poste. */
export const SignPost = (p: P) => (
  <svg viewBox="0 0 200 230" aria-hidden="true" {...p}>
    <rect x="96" y="30" width="8" height="196" rx="3" fill="#6b4a22" />
    <g>
      <path d="M20 40 H150 L176 62 L150 84 H20 Z" fill="#e9c777" stroke="#8a6a2e" strokeWidth="2" />
      <text x="88" y="68" textAnchor="middle" fontFamily="serif" fontSize="17" fill="#2a1612">
        País das
      </text>
    </g>
    <g>
      <path d="M180 96 H50 L24 118 L50 140 H180 Z" fill="#f1dca0" stroke="#8a6a2e" strokeWidth="2" />
      <text x="112" y="124" textAnchor="middle" fontFamily="serif" fontSize="17" fill="#2a1612">
        Maravilhas
      </text>
    </g>
  </svg>
)

export const Mushroom = ({ uid = 'mu', ...p }: P & { uid?: string }) => (
  <svg viewBox="0 0 80 90" aria-hidden="true" {...p}>
    <path d="M32 50 H48 V82 Q40 88 32 82 Z" fill="#f8e9de" />
    <path d="M4 52 C4 22 24 6 40 6 C58 6 76 22 76 52 Q40 62 4 52 Z" fill="#b3213a" />
    <circle cx="26" cy="30" r="6" fill="#fdf4ec" />
    <circle cx="48" cy="22" r="5" fill="#fdf4ec" />
    <circle cx="58" cy="40" r="6" fill="#fdf4ec" />
    <circle cx="36" cy="44" r="4" fill="#fdf4ec" />
  </svg>
)

/** Silhueta de castelo sobre um caminho sinuoso, com cogumelos. */
export const CastleScene = (p: P) => (
  <svg viewBox="0 0 520 190" aria-hidden="true" {...p}>
    <g fill="#140a0c">
      <path d="M214 150 V92 L224 70 L234 92 V80 L246 52 L258 80 V60 L270 26 L282 60 V80 L294 52 L306 80 V92 L316 70 L326 92 V150 Z" />
      <path d="M262 150 V122 Q270 108 278 122 V150 Z" fill="#f8e9de" />
      <path d="M140 160 C190 148 240 158 260 152 C280 158 330 148 380 160 L380 190 H140 Z" />
    </g>
    <path d="M250 190 C246 176 270 170 266 158 C264 152 262 152 262 152" fill="none" stroke="#f8e9de" strokeWidth="9" strokeLinecap="round" opacity=".9" />
    <Mushroom x={96} y={96} width={70} height={79} uid="cs-1" />
    <Mushroom x={366} y={104} width={56} height={63} uid="cs-2" />
    <path d="M60 140 q10 -14 22 -4 M430 126 q12 -16 24 -4" fill="none" stroke="#140a0c" strokeWidth="2.4" />
    <Butterfly x={190} y={30} width={26} height={19} />
    <Butterfly x={330} y={22} width={22} height={16} />
  </svg>
)

/** Laços espalhados, cada um com tamanho, giro e atraso próprios. */
export type BowSpec = { l?: string; r?: string; t?: string; b?: string; w: number; rot: number; tone?: 'ink' | 'rose'; d?: number }

export const BowScatter = ({ items, prefix, dark = false, className = '' }: { items: BowSpec[]; prefix: string; dark?: boolean; className?: string }) => (
  <div className={`deco bowscatter ${dark ? 'bowscatter--dark' : ''} ${className}`} aria-hidden="true">
    {items.map((it, i) => (
      <span
        key={i}
        className="sbow"
        style={
          {
            left: it.l,
            right: it.r,
            top: it.t,
            bottom: it.b,
            width: it.w,
            rotate: `${it.rot}deg`,
            '--d': `${it.d ?? (i % 5) * 0.7}s`,
          } as CSSProperties
        }
      >
        <BowIcon tone={it.tone ?? 'ink'} uid={`${prefix}-${i}`} />
      </span>
    ))}
  </div>
)

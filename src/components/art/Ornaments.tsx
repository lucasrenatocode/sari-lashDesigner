import type { SVGProps } from 'react'

/** Ícones e ornamentos em traço fino, no estilo gravura. Todos usam `currentColor`. */
type P = SVGProps<SVGSVGElement>
const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

export const KeyIcon = (p: P) => (
  <svg viewBox="0 0 120 40" {...base} {...p}>
    <circle cx="20" cy="20" r="13" />
    <circle cx="20" cy="20" r="5" />
    <path d="M33 20 H112 M92 20 v10 M102 20 v7 M82 20 v6" />
  </svg>
)

export const KeyholeIcon = (p: P) => (
  <svg viewBox="0 0 40 60" {...base} {...p}>
    <path d="M20 4 a14 14 0 0 0 -6 26.6 L9 54 h22 l-5 -23.4 A14 14 0 0 0 20 4 Z" />
    <circle cx="20" cy="18" r="4.5" />
  </svg>
)

export const TeaCupIcon = (p: P) => (
  <svg viewBox="0 0 90 70" {...base} {...p}>
    <path d="M10 26 h56 v10 a28 22 0 0 1 -56 0 Z" />
    <path d="M66 30 h6 a9 9 0 0 1 0 18 h-9" />
    <path d="M6 62 h64" />
    <path d="M28 10 c-4 -4 4 -6 0 -10 M42 10 c-4 -4 4 -6 0 -10" />
  </svg>
)

export const SpadeIcon = (p: P) => (
  <svg viewBox="0 0 40 48" {...base} {...p}>
    <path d="M20 3 C 38 18 40 30 28 31 C 24 31 21 29 20 27 C 21 36 23 41 27 45 H13 C 17 41 19 36 20 27 C 19 29 16 31 12 31 C 0 30 2 18 20 3 Z" />
  </svg>
)

export const HeartIcon = (p: P) => (
  <svg viewBox="0 0 40 40" {...base} {...p}>
    <path d="M20 36 C 2 22 6 6 15 6 C 18 6 20 9 20 11 C 20 9 22 6 25 6 C 34 6 38 22 20 36 Z" />
  </svg>
)

export const DiamondIcon = (p: P) => (
  <svg viewBox="0 0 40 40" {...base} {...p}>
    <path d="M20 3 L35 20 L20 37 L5 20 Z M5 20 H35" />
  </svg>
)

export const FlowerIcon = (p: P) => (
  <svg viewBox="0 0 50 60" {...base} {...p}>
    <path d="M25 58 C 25 44 24 36 25 28" />
    <path d="M25 28 C 14 24 12 12 25 4 C 38 12 36 24 25 28 Z" />
    <path d="M25 28 C 12 30 4 22 8 12 C 20 12 26 18 25 28 Z" />
    <path d="M25 28 C 38 30 46 22 42 12 C 30 12 24 18 25 28 Z" />
    <path d="M25 46 C 16 44 12 48 10 52 C 18 52 22 50 25 46 Z" />
  </svg>
)

export const EyeIcon = (p: P) => (
  <svg viewBox="0 0 80 44" {...base} {...p}>
    <path d="M3 22 C 16 4, 64 4, 77 22 C 64 40, 16 40, 3 22 Z" />
    <circle cx="40" cy="22" r="9" />
    <circle cx="40" cy="22" r="3" />
    <path d="M12 12 l-5 -6 M26 7 l-3 -7 M40 5 v-7 M54 7 l3 -7 M68 12 l5 -6" />
  </svg>
)

export const ClockIcon = (p: P) => (
  <svg viewBox="0 0 50 60" {...base} {...p}>
    <circle cx="25" cy="34" r="21" />
    <rect x="21" y="3" width="8" height="7" rx="2" />
    <path d="M25 34 V22 M25 34 L34 39" />
    <path d="M25 17 v3 M25 48 v3 M10 34 h3 M37 34 h3" />
  </svg>
)

export const SparkIcon = (p: P) => (
  <svg viewBox="0 0 40 40" {...base} {...p}>
    <path d="M20 2 C 21 14 26 19 38 20 C 26 21 21 26 20 38 C 19 26 14 21 2 20 C 14 19 19 14 20 2 Z" />
  </svg>
)

export const DoorIcon = (p: P) => (
  <svg viewBox="0 0 40 56" {...base} {...p}>
    <path d="M4 54 V20 a16 16 0 0 1 32 0 V54 Z" />
    <path d="M10 54 V22 a10 10 0 0 1 20 0 V54" />
    <circle cx="28" cy="36" r="1.8" fill="currentColor" />
  </svg>
)

export const WhatsAppIcon = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.9L2 22l5.25-1.5A9.9 9.9 0 1 0 12.04 2Zm0 1.8a8.1 8.1 0 1 1-4.3 15L7.4 18.6l-2.9.83.85-2.8-.2-.3A8.1 8.1 0 0 1 12.04 3.8Zm-3.2 3.7c-.2 0-.5.07-.75.35-.25.28-.98.96-.98 2.35s1 2.73 1.14 2.92c.14.18 1.97 3.13 4.84 4.27 2.4.95 2.88.76 3.4.71.52-.05 1.67-.68 1.9-1.34.23-.66.23-1.22.16-1.34-.07-.12-.26-.19-.54-.33-.28-.14-1.67-.82-1.93-.92-.26-.1-.45-.14-.63.14-.19.28-.73.92-.9 1.1-.16.19-.33.21-.61.07-.28-.14-1.2-.44-2.28-1.4-.84-.75-1.41-1.68-1.58-1.96-.16-.28-.02-.43.12-.57.13-.13.28-.33.42-.5.14-.16.19-.28.28-.47.1-.19.05-.35-.02-.5-.07-.14-.62-1.52-.86-2.08-.22-.54-.46-.47-.63-.48h-.54Z" />
  </svg>
)

export const InstagramIcon = (p: P) => (
  <svg viewBox="0 0 24 24" {...base} strokeWidth={1.7} {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
  </svg>
)

export const ArrowIcon = (p: P) => (
  <svg viewBox="0 0 24 24" {...base} strokeWidth={1.8} {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

/** Floreio de canto para molduras. Origem no canto superior esquerdo. */
export const CornerFlourish = (p: P) => (
  <svg viewBox="0 0 80 80" {...base} {...p}>
    <path d="M2 78 V22 C2 10 10 2 22 2 H78" />
    <path d="M10 70 V26 C10 17 17 10 26 10 H70" opacity=".55" />
    <path d="M22 22 c8 0 14 6 14 14 c-8 0 -14 -6 -14 -14 Z" />
    <circle cx="22" cy="22" r="2" fill="currentColor" stroke="none" />
  </svg>
)

/**
 * Laço de cetim (referência: laço preto de fita). Duas alças, nó central e duas pontas,
 * com brilho suave de cetim. `tone` troca a cor; `uid` evita ids repetidos no mesmo SVG-doc.
 */
const BOW_TONES = {
  ink: { a: '#3a3a3e', b: '#0b0b0d', edge: '#c9a45c', sheen: '#8d8f98' },
  rose: { a: '#c4596f', b: '#7a1f38', edge: '#e8c9cf', sheen: '#f0b8c4' },
} as const

export const BowIcon = ({ tone = 'ink', uid = 'bow', ...p }: P & { tone?: keyof typeof BOW_TONES; uid?: string }) => {
  const c = BOW_TONES[tone]
  const g = `${uid}-g`
  const s = `${uid}-s`
  return (
    <svg viewBox="0 0 160 110" aria-hidden="true" {...p}>
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={c.a} />
          <stop offset="1" stopColor={c.b} />
        </linearGradient>
        <linearGradient id={s} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={c.sheen} stopOpacity="0" />
          <stop offset="0.5" stopColor={c.sheen} stopOpacity="0.55" />
          <stop offset="1" stopColor={c.sheen} stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* pontas */}
      <path d="M70 58 L44 104 L62 98 L72 106 L82 66 Z" fill={`url(#${g})`} stroke={c.edge} strokeWidth="0.8" strokeOpacity="0.6" />
      <path d="M90 58 L116 104 L98 98 L88 106 L78 66 Z" fill={`url(#${g})`} stroke={c.edge} strokeWidth="0.8" strokeOpacity="0.6" />
      {/* alças */}
      <path d="M72 54 C52 20 14 6 6 24 C-2 44 20 76 72 62 Z" fill={`url(#${g})`} stroke={c.edge} strokeWidth="0.8" strokeOpacity="0.6" />
      <path d="M88 54 C108 20 146 6 154 24 C162 44 140 76 88 62 Z" fill={`url(#${g})`} stroke={c.edge} strokeWidth="0.8" strokeOpacity="0.6" />
      {/* brilho do cetim */}
      <path d="M64 52 C46 30 22 20 16 28 C28 34 48 44 64 58 Z" fill={`url(#${s})`} />
      <path d="M96 52 C114 30 138 20 144 28 C132 34 112 44 96 58 Z" fill={`url(#${s})`} />
      {/* nó */}
      <rect x="68" y="46" width="24" height="22" rx="8" fill={`url(#${g})`} stroke={c.edge} strokeWidth="0.9" strokeOpacity="0.7" />
      <path d="M74 50 C78 56 78 58 74 64 M86 50 C82 56 82 58 86 64" stroke={c.sheen} strokeOpacity="0.35" strokeWidth="1" fill="none" />
    </svg>
  )
}

export const PinIcon = (p: P) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>
    <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
    <circle cx="12" cy="9.5" r="2.6" />
  </svg>
)

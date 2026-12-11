import { useMemo } from 'react'
import { Rabbit } from './Rabbit'
import { Flower, GuardCard, Layer, Mushroom, SceneDefs, rng } from './scene-utils'

/** Geometria compartilhada com o Hero (animação do coelho). */
export const SCENE = {
  doorX: 1230,
  groundY: 772,
  rabbitScale: 0.62,
}

const UID = 'hs'

function FarTrees() {
  const trees = useMemo(() => {
    const r = rng(11)
    const out: { d: string; canopy: { cx: number; cy: number; r: number }[]; tone: number }[] = []
    for (let x = -260; x < 1900; x += 96 + r() * 70) {
      const h = 380 + r() * 300
      const w = 22 + r() * 22
      const lean = (r() - 0.5) * 60
      const top = 790 - h
      const d = `M${x - w} 800 C ${x - w * 0.6} ${790 - h * 0.4}, ${x + lean - w * 0.4} ${top + 80}, ${x + lean - w * 0.3} ${top} L${x + lean + w * 0.3} ${top} C ${x + lean + w * 0.4} ${top + 80}, ${x + w * 0.6} ${790 - h * 0.4}, ${x + w} 800 Z`
      const canopy = Array.from({ length: 4 + Math.floor(r() * 3) }, () => ({
        cx: x + lean + (r() - 0.5) * 190,
        cy: top - 10 + (r() - 0.5) * 120,
        r: 58 + r() * 78,
      }))
      out.push({ d, canopy, tone: r() })
    }
    return out
  }, [])
  return (
    <g>
      {trees.map((t, i) => (
        <g key={i} fill={t.tone > 0.5 ? '#0b2118' : '#0d281d'}>
          <path d={t.d} />
          {t.canopy.map((c, j) => (
            <circle key={j} cx={c.cx} cy={c.cy} r={c.r} />
          ))}
        </g>
      ))}
      <rect x="-400" y="560" width="2400" height="260" fill={`url(#${UID}-fog)`} />
    </g>
  )
}

function Hedge() {
  const leaves = useMemo(() => {
    const r = rng(23)
    return Array.from({ length: 520 }, () => ({
      x: -300 + r() * 2300,
      y: 560 + r() * 230,
      rx: 8 + r() * 16,
      ry: 5 + r() * 9,
      rot: r() * 180,
      tone: r(),
    }))
  }, [])
  const wall =
    'M-400 800 L-400 640 C -300 600, -250 640, -160 620 C -60 596, 0 626, 90 612 C 190 596, 260 628, 360 610 C 470 590, 540 626, 640 612 C 740 598, 820 630, 920 612 C 1020 594, 1090 628, 1190 606 C 1290 584, 1370 622, 1470 606 C 1570 590, 1650 624, 1760 606 C 1860 590, 1960 620, 2100 604 L2100 800 Z'
  return (
    <g>
      <clipPath id={`${UID}-wallClip`}>
        <path d={wall} />
      </clipPath>
      <path d={wall} fill="#0f3023" />
      <g clipPath={`url(#${UID}-wallClip)`}>
        {leaves.map((l, i) => (
          <ellipse
            key={i}
            cx={l.x}
            cy={l.y}
            rx={l.rx}
            ry={l.ry}
            transform={`rotate(${l.rot} ${l.x} ${l.y})`}
            fill={l.tone > 0.66 ? '#1a4a35' : l.tone > 0.33 ? '#0b2519' : '#154030'}
            opacity={0.85}
          />
        ))}
        <rect x="-400" y="560" width="2500" height="240" fill={`url(#${UID}-hedgeShade)`} />
      </g>
    </g>
  )
}

function Ground() {
  const { quads } = useMemo(() => {
    const vx = SCENE.doorX
    const vy = 640
    const y0 = SCENE.groundY
    const rows = [0, 0.1, 0.24, 0.42, 0.66, 1, 1.5, 2.2]
    const yAt = (t: number) => y0 + t * 120
    const xAt = (k: number, y: number) => vx + k * 120 * ((y - vy) / (y0 + 120 - vy))
    const out: { d: string; light: boolean }[] = []
    for (let j = 0; j < rows.length - 1; j++) {
      const ya = yAt(rows[j])
      const yb = yAt(rows[j + 1])
      for (let k = -22; k < 22; k++) {
        const d = `M${xAt(k, ya)} ${ya} L${xAt(k + 1, ya)} ${ya} L${xAt(k + 1, yb)} ${yb} L${xAt(k, yb)} ${yb} Z`
        out.push({ d, light: (j + k) % 2 === 0 })
      }
    }
    return { quads: out }
  }, [])
  return (
    <g>
      <rect x="-400" y={SCENE.groundY - 2} width="2500" height="500" fill={`url(#${UID}-ground)`} />
      {quads.map((q, i) => (
        <path key={i} d={q.d} fill={q.light ? '#e3c98d' : '#000'} opacity={q.light ? 0.1 : 0.22} />
      ))}
      <rect x="-400" y={SCENE.groundY - 2} width="2500" height="30" fill={`url(#${UID}-horizonShade)`} />
    </g>
  )
}

/** A porta: arco de folhagem, folha que gira e a luz que vaza. */
function Door() {
  const x = SCENE.doorX
  const y = SCENE.groundY
  const w = 130
  const h = 215
  const x0 = x - w / 2
  const x1 = x + w / 2
  const leaf = `M${x0} ${y} V${y - h} A${w / 2} ${w / 2} 0 0 1 ${x1} ${y - h} V${y} Z`
  return (
    <g className="door">
      {/* halo */}
      <ellipse className="door-halo" cx={x} cy={y - h * 0.62} rx="330" ry="340" fill={`url(#${UID}-halo)`} opacity=".5" />

      {/* arco de folhagem */}
      <path
        d={`M${x0 - 46} ${y} V${y - h} A${w / 2 + 46} ${w / 2 + 46} 0 0 1 ${x1 + 46} ${y - h} V${y} Z`}
        fill="#0a2016"
        stroke="#c9a45c"
        strokeOpacity=".5"
        strokeWidth="1.5"
      />
      <path
        d={`M${x0 - 22} ${y} V${y - h} A${w / 2 + 22} ${w / 2 + 22} 0 0 1 ${x1 + 22} ${y - h} V${y} Z`}
        fill="#06140e"
        stroke="#c9a45c"
        strokeOpacity=".8"
        strokeWidth="2"
      />

      {/* interior iluminado */}
      <clipPath id={`${UID}-doorClip`}>
        <path d={leaf} />
      </clipPath>
      <g clipPath={`url(#${UID}-doorClip)`}>
        <rect x={x0} y={y - h - w / 2} width={w} height={h + w / 2} fill={`url(#${UID}-doorLight)`} />
        <g className="door-beyond" opacity=".95">
          <path d={`M${x0} ${y - 60} C ${x0 + 30} ${y - 84}, ${x - 10} ${y - 70}, ${x1} ${y - 96} V${y} H${x0} Z`} fill="#3d8a73" opacity=".55" />
          <path d={`M${x0} ${y - 36} C ${x0 + 40} ${y - 58}, ${x + 20} ${y - 40}, ${x1} ${y - 62} V${y} H${x0} Z`} fill="#1e5a49" opacity=".7" />
          <path d={`M${x - 10} ${y} L${x - 2} ${y - 52} L${x + 8} ${y - 52} L${x + 20} ${y} Z`} fill="#f6eed9" opacity=".65" />
        </g>
        <g className="door-rays" opacity=".0">
          <path d={`M${x} ${y - 110} L${x - 220} ${y + 60} L${x - 120} ${y + 60} Z`} fill="#fff6d8" opacity=".25" />
          <path d={`M${x} ${y - 110} L${x + 60} ${y + 60} L${x + 190} ${y + 60} Z`} fill="#fff6d8" opacity=".2" />
        </g>
      </g>

      {/* folha da porta (dobradiça à esquerda) */}
      <g className="door-leaf" data-hinge={`${x0} ${y}`}>
        <path d={leaf} fill={`url(#${UID}-wood)`} stroke="#d9bc7e" strokeWidth="2.4" />
        <path
          d={`M${x0 + 16} ${y - 18} V${y - h + 6} A${w / 2 - 16} ${w / 2 - 16} 0 0 1 ${x1 - 16} ${y - h + 6} V${y - 18} Z`}
          fill="none"
          stroke="#d9bc7e"
          strokeOpacity=".55"
          strokeWidth="1.4"
        />
        <path d={`M${x0 + 16} ${y - 112} H${x1 - 16}`} stroke="#d9bc7e" strokeOpacity=".55" strokeWidth="1.4" />
        {/* dobradiças */}
        <rect x={x0 + 2} y={y - h + 42} width="22" height="7" rx="3" fill="#c9a45c" />
        <rect x={x0 + 2} y={y - 54} width="22" height="7" rx="3" fill="#c9a45c" />
        {/* maçaneta + fechadura */}
        <circle cx={x1 - 18} cy={y - 100} r="7" fill={`url(#${UID}-brass)`} stroke="#6b5126" strokeWidth=".8" />
        <g fill="#2a1a10" transform={`translate(${x1 - 18} ${y - 134})`}>
          <circle r="4.6" />
          <path d="M-2.4 3 L2.4 3 L3.6 13 L-3.6 13 Z" />
        </g>
        <path
          d={`M${x - 20} ${y - h + 44} a 20 20 0 0 1 40 0`}
          fill="none"
          stroke="#d9bc7e"
          strokeOpacity=".45"
          strokeWidth="1.2"
        />
      </g>

      {/* degrau */}
      <rect x={x0 - 58} y={y - 4} width={w + 116} height="10" rx="2" fill="#1b3a2d" stroke="#c9a45c" strokeOpacity=".4" />
      {/* luz derramada no chão */}
      <ellipse className="door-spill" cx={x} cy={y + 22} rx="200" ry="30" fill={`url(#${UID}-spill)`} opacity="0" />
    </g>
  )
}

/** Chave dourada pendurada em um cipó. */
function HangingKey({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} -120)`}>
      <g className="swing" style={{ transformOrigin: '0px 0px' }}>
        <path d="M0 0 C 14 90, -16 190, 0 300" stroke="#2f6a4c" strokeWidth="5" fill="none" strokeLinecap="round" />
        <g transform="translate(0 300)">
          <circle r="22" fill="none" stroke={`url(#${UID}-brass)`} strokeWidth="7" />
          <circle r="9" fill="none" stroke={`url(#${UID}-brass)`} strokeWidth="3" />
          <rect x="-4" y="21" width="8" height="96" rx="3" fill={`url(#${UID}-brass)`} />
          <path d="M4 82 h22 v10 h-22 z M4 100 h16 v9 h-16 z" fill={`url(#${UID}-brass)`} />
        </g>
      </g>
    </g>
  )
}

export function HeroScene({ viewBox }: { viewBox: string }) {
  const fireflies = useMemo(() => {
    const r = rng(77)
    return Array.from({ length: 30 }, () => ({
      x: 120 + r() * 1500,
      y: 110 + r() * 640,
      r: 1.6 + r() * 2.6,
      d: 4 + r() * 6,
      delay: r() * -8,
    }))
  }, [])

  const s = SCENE.rabbitScale
  const feetY = SCENE.groundY + 22

  return (
    <svg
      className="scene-svg"
      viewBox={viewBox}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <SceneDefs uid={UID} />
      <defs>
        <linearGradient id={`${UID}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#050f0a" />
          <stop offset=".5" stopColor="#0c2519" />
          <stop offset="1" stopColor="#1b4a38" />
        </linearGradient>
        <linearGradient id={`${UID}-fog`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1b4a38" stopOpacity="0" />
          <stop offset="1" stopColor="#1b4a38" stopOpacity=".85" />
        </linearGradient>
        <linearGradient id={`${UID}-hedgeShade`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".55" />
        </linearGradient>
        <linearGradient id={`${UID}-ground`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#10301f" />
          <stop offset="1" stopColor="#050f0a" />
        </linearGradient>
        <linearGradient id={`${UID}-horizonShade`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity=".5" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`${UID}-halo`} cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#f1dca0" stopOpacity=".55" />
          <stop offset="1" stopColor="#f1dca0" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${UID}-doorLight`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff3cf" />
          <stop offset=".6" stopColor="#e9c777" />
          <stop offset="1" stopColor="#b8893a" />
        </linearGradient>
        <linearGradient id={`${UID}-wood`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4a2a22" />
          <stop offset="1" stopColor="#25120f" />
        </linearGradient>
        <linearGradient id={`${UID}-brass`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f1dca0" />
          <stop offset=".5" stopColor="#c9a45c" />
          <stop offset="1" stopColor="#8a6a2e" />
        </linearGradient>
        <radialGradient id={`${UID}-spill`} cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#f6dc9a" stopOpacity=".9" />
          <stop offset="1" stopColor="#f6dc9a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${UID}-glow`} cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#f1dca0" stopOpacity=".9" />
          <stop offset="1" stopColor="#f1dca0" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* céu */}
      <rect x="-600" y="-700" width="2800" height="2200" fill={`url(#${UID}-sky)`} />

      {/* grande relógio-lua */}
      <Layer depth={3}>
        <g className="moonclock" transform="translate(470 250)" opacity=".85">
          <circle r="230" fill="none" stroke="#d9bc7e" strokeOpacity=".28" strokeWidth="2" />
          <circle r="214" fill="none" stroke="#d9bc7e" strokeOpacity=".14" strokeWidth="1" />
          {Array.from({ length: 60 }, (_, i) => (
            <line key={i} x1="0" y1="-214" x2="0" y2={i % 5 === 0 ? -192 : -204} stroke="#d9bc7e" strokeOpacity={i % 5 === 0 ? 0.4 : 0.2} strokeWidth={i % 5 === 0 ? 2.4 : 1} transform={`rotate(${i * 6})`} />
          ))}
          <g className="moonclock-hour" style={{ transformOrigin: '0 0' }}>
            <path d="M0 0 V-120" stroke="#d9bc7e" strokeOpacity=".35" strokeWidth="6" strokeLinecap="round" />
          </g>
          <g className="moonclock-min" style={{ transformOrigin: '0 0' }}>
            <path d="M0 0 V-178" stroke="#d9bc7e" strokeOpacity=".35" strokeWidth="3.4" strokeLinecap="round" />
          </g>
        </g>
      </Layer>

      <Layer depth={6}>
        <FarTrees />
      </Layer>

      <Layer depth={11}>
        <Hedge />
        <GuardCard x={1010} y={SCENE.groundY + 8} suit="spade" rotate={-5} s={0.95} />
        <GuardCard x={1455} y={SCENE.groundY + 6} suit="heart" rotate={4} s={0.9} />
      </Layer>

      {/* palco: chão, porta e coelho andam juntos para não perder o alinhamento */}
      <Layer depth={14}>
        <Ground />
        <Door />
        <g className="rabbit-wrap">
          <g className="rabbit-shrink">
            <g transform={`translate(0 ${feetY - 410 * s}) scale(${s})`}>
              <Rabbit asGroup uid="hero-rb" />
            </g>
          </g>
        </g>
      </Layer>

      {/* vagalumes */}
      <Layer depth={18}>
        {fireflies.map((f, i) => (
          <g key={i} className="firefly" style={{ animationDuration: `${f.d}s`, animationDelay: `${f.delay}s` }}>
            <circle cx={f.x} cy={f.y} r={f.r * 5} fill={`url(#${UID}-glow)`} opacity=".55" />
            <circle cx={f.x} cy={f.y} r={f.r} fill="#fff3cf" />
          </g>
        ))}
      </Layer>

      <Layer depth={10}>
        <HangingKey x={1385} />
      </Layer>

      {/* primeiro plano — mantém livre a faixa por onde o coelho corre */}
      <Layer depth={30}>
        <Mushroom x={70} y={965} s={0.8} tone="plum" rotate={-3} uid={UID} />
        <Mushroom x={380} y={990} s={0.5} tone="blue" rotate={4} uid={UID} />
        <Mushroom x={1010} y={905} s={0.3} tone="plum" rotate={-6} uid={UID} />
        <Mushroom x={1650} y={930} s={1.05} tone="blue" rotate={3} uid={UID} />
        <Flower x={240} y={960} h={150} s={1} lean={34} delay={-1} uid={UID} />
        <Flower x={760} y={940} h={120} s={0.9} lean={-30} delay={-3} accent="#d9bc7e" uid={UID} />
        <Flower x={1350} y={910} h={250} s={1} lean={40} delay={-2} uid={UID} />
        <Flower x={1500} y={930} h={340} s={1.15} lean={-60} delay={-4} accent="#d9bc7e" uid={UID} />
        <Flower x={1560} y={910} h={200} s={0.8} lean={30} delay={-5} uid={UID} />
      </Layer>
    </svg>
  )
}

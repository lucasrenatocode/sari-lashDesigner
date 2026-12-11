import { forwardRef } from 'react'

/**
 * A última porta da jornada. A folha (`.fd-leaf`) gira a partir da dobradiça;
 * o Anamnesis anima `scaleX` conforme a pessoa avança nas etapas.
 */
export const FichaDoor = forwardRef<SVGSVGElement>(function FichaDoor(_, ref) {
  const cx = 250
  const gy = 470
  const w = 150
  const h = 250
  const x0 = cx - w / 2
  const x1 = cx + w / 2
  const leaf = `M${x0} ${gy} V${gy - h} A${w / 2} ${w / 2} 0 0 1 ${x1} ${gy - h} V${gy} Z`
  const outer = (pad: number) => `M${x0 - pad} ${gy} V${gy - h} A${w / 2 + pad} ${w / 2 + pad} 0 0 1 ${x1 + pad} ${gy - h} V${gy} Z`

  return (
    <svg ref={ref} className="fd" viewBox="0 0 420 520" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="fd-halo" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#f1dca0" stopOpacity=".6" />
          <stop offset="1" stopColor="#f1dca0" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="fd-light" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff3cf" />
          <stop offset=".6" stopColor="#e9c777" />
          <stop offset="1" stopColor="#b8893a" />
        </linearGradient>
        <linearGradient id="fd-wood" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4a2a22" />
          <stop offset="1" stopColor="#25120f" />
        </linearGradient>
        <linearGradient id="fd-brass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f1dca0" />
          <stop offset=".5" stopColor="#c9a45c" />
          <stop offset="1" stopColor="#8a6a2e" />
        </linearGradient>
        <radialGradient id="fd-spill" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#f6dc9a" stopOpacity=".9" />
          <stop offset="1" stopColor="#f6dc9a" stopOpacity="0" />
        </radialGradient>
        <clipPath id="fd-clip">
          <path d={leaf} />
        </clipPath>
      </defs>

      <ellipse className="fd-halo" cx={cx} cy={gy - h * 0.55} rx="230" ry="260" fill="url(#fd-halo)" opacity=".35" />

      {/* arco */}
      <path d={outer(52)} fill="#0a2016" stroke="#c9a45c" strokeOpacity=".5" strokeWidth="1.5" />
      <path d={outer(26)} fill="#06140e" stroke="#c9a45c" strokeOpacity=".85" strokeWidth="2" />
      {/* folhagem do arco */}
      <g fill="#14412f" opacity=".9">
        {[-1, 1].map((side) =>
          Array.from({ length: 7 }, (_, i) => (
            <ellipse
              key={`${side}-${i}`}
              cx={cx + side * (w / 2 + 38)}
              cy={gy - 20 - i * 34}
              rx="14"
              ry="8"
              transform={`rotate(${side * (30 + i * 6)} ${cx + side * (w / 2 + 38)} ${gy - 20 - i * 34})`}
            />
          )),
        )}
      </g>

      {/* interior iluminado */}
      <g clipPath="url(#fd-clip)">
        <rect x={x0} y={gy - h - w / 2} width={w} height={h + w / 2} fill="url(#fd-light)" />
        <path d={`M${x0} ${gy - 70} C ${x0 + 40} ${gy - 100}, ${cx} ${gy - 80}, ${x1} ${gy - 110} V${gy} H${x0} Z`} fill="#3d8a73" opacity=".55" />
        <path d={`M${x0} ${gy - 40} C ${x0 + 50} ${gy - 66}, ${cx + 20} ${gy - 46}, ${x1} ${gy - 70} V${gy} H${x0} Z`} fill="#1e5a49" opacity=".7" />
        <path d={`M${cx - 12} ${gy} L${cx - 2} ${gy - 62} L${cx + 10} ${gy - 62} L${cx + 24} ${gy} Z`} fill="#f6eed9" opacity=".65" />
        <g className="fd-rays" opacity="0">
          <path d={`M${cx} ${gy - 120} L${cx - 250} ${gy + 60} L${cx - 130} ${gy + 60} Z`} fill="#fff6d8" opacity=".25" />
          <path d={`M${cx} ${gy - 120} L${cx + 70} ${gy + 60} L${cx + 220} ${gy + 60} Z`} fill="#fff6d8" opacity=".2" />
        </g>
      </g>

      {/* folha */}
      <g className="fd-leaf" data-hinge={`${x0} ${gy}`}>
        <path d={leaf} fill="url(#fd-wood)" stroke="#d9bc7e" strokeWidth="2.6" />
        <path
          d={`M${x0 + 18} ${gy - 20} V${gy - h + 8} A${w / 2 - 18} ${w / 2 - 18} 0 0 1 ${x1 - 18} ${gy - h + 8} V${gy - 20} Z`}
          fill="none"
          stroke="#d9bc7e"
          strokeOpacity=".55"
          strokeWidth="1.4"
        />
        <path d={`M${x0 + 18} ${gy - 130} H${x1 - 18}`} stroke="#d9bc7e" strokeOpacity=".55" strokeWidth="1.4" />
        <rect x={x0 + 2} y={gy - h + 50} width="24" height="8" rx="3" fill="#c9a45c" />
        <rect x={x0 + 2} y={gy - 60} width="24" height="8" rx="3" fill="#c9a45c" />
        <circle cx={x1 - 20} cy={gy - 116} r="8" fill="url(#fd-brass)" stroke="#6b5126" strokeWidth=".8" />
        <g fill="#2a1a10" transform={`translate(${x1 - 20} ${gy - 154})`}>
          <circle r="5.2" />
          <path d="M-2.6 3.4 L2.6 3.4 L4 15 L-4 15 Z" />
        </g>
      </g>

      <rect x={x0 - 66} y={gy - 4} width={w + 132} height="11" rx="2" fill="#1b3a2d" stroke="#c9a45c" strokeOpacity=".4" />
      <ellipse className="fd-spill" cx={cx} cy={gy + 26} rx="230" ry="32" fill="url(#fd-spill)" opacity="0" />
    </svg>
  )
})

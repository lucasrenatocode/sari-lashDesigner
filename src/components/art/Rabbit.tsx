import { forwardRef } from 'react'

type Props = {
  className?: string
  /** Quando usado dentro de outro <svg>, renderiza só o <g>. */
  asGroup?: boolean
  /** Prefixo para ids de gradiente (evita colisão quando há mais de um coelho). */
  uid?: string
}

/**
 * O Coelho Branco — personagem-guia.
 * Desenhado de perfil, virado para a direita, em pé (viewBox 300 x 440, chão em y=420).
 *
 * Cada parte móvel tem uma classe `.rb-*` e `data-pivot="x y"` (em unidades do viewBox)
 * para que o GSAP anime com `svgOrigin`:
 *   .rb-body   .rb-head   .rb-ear-front   .rb-ear-back
 *   .rb-leg-a  .rb-leg-b  .rb-arm-front   .rb-arm-back
 *   .rb-watch  .pw-hour   .pw-minute      .rb-tail  .rb-shadow
 */
export const Rabbit = forwardRef<SVGGElement | SVGSVGElement, Props>(function Rabbit(
  { className, asGroup = false, uid = 'rb' },
  ref,
) {
  const g = (n: string) => `${uid}-${n}`
  const content = (
    <>
      <defs>
        <radialGradient id={g('fur')} cx=".32" cy=".25" r="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".38" stopColor="#fbf6ea" />
          <stop offset=".78" stopColor="#e6dac2" />
          <stop offset="1" stopColor="#c6b693" />
        </radialGradient>
        <radialGradient id={g('headShade')} cx=".38" cy=".3" r=".85">
          <stop offset=".45" stopColor="#7a5a3a" stopOpacity="0" />
          <stop offset="1" stopColor="#6b4a2c" stopOpacity=".38" />
        </radialGradient>
        <linearGradient id={g('limbShade')} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity=".35" />
          <stop offset=".45" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#5a3b22" stopOpacity=".3" />
        </linearGradient>
        <linearGradient id={g('coatVol')} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#2a0610" stopOpacity=".45" />
          <stop offset=".3" stopColor="#ff9aa8" stopOpacity=".12" />
          <stop offset=".6" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#12020a" stopOpacity=".5" />
        </linearGradient>
        <radialGradient id={g('iris')} cx=".4" cy=".35" r=".75">
          <stop offset="0" stopColor="#8a4a2a" />
          <stop offset=".6" stopColor="#4a2214" />
          <stop offset="1" stopColor="#1c0a06" />
        </radialGradient>
        <radialGradient id={g('btn')} cx=".35" cy=".3" r=".8">
          <stop offset="0" stopColor="#fff6cf" />
          <stop offset=".5" stopColor="#d9b86a" />
          <stop offset="1" stopColor="#7a5a24" />
        </radialGradient>
        <linearGradient id={g('furShade')} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#d6c9b0" />
          <stop offset="1" stopColor="#efe6d3" />
        </linearGradient>
        <linearGradient id={g('ear')} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#f2c1bd" />
          <stop offset="1" stopColor="#e9a5a6" />
        </linearGradient>
        <linearGradient id={g('coat')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8d3045" />
          <stop offset="1" stopColor="#561624" />
        </linearGradient>
        <linearGradient id={g('vest')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6a4236" />
          <stop offset="1" stopColor="#3b221b" />
        </linearGradient>
        <linearGradient id={g('gold')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f1dca0" />
          <stop offset=".5" stopColor="#c9a45c" />
          <stop offset="1" stopColor="#8a6a2e" />
        </linearGradient>
        <radialGradient id={g('face')} cx=".4" cy=".35" r=".8">
          <stop offset="0" stopColor="#fffaf0" />
          <stop offset="1" stopColor="#eadfc4" />
        </radialGradient>
        <radialGradient id={g('shadow')} cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#000" stopOpacity=".55" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse className="rb-shadow" cx="150" cy="416" rx="96" ry="10" fill={`url(#${g('shadow')})`} />

      <g className="rb-body" data-pivot="150 330">
        {/* orelha de trás */}
        <g className="rb-ear-back" data-pivot="162 92">
          <path
            d="M152 96 C146 66 142 38 150 12 C157 2 169 8 171 22 C177 50 181 74 178 96 Z"
            fill={`url(#${g('furShade')})`}
            stroke="#b9a889"
            strokeWidth="1"
          />
          <path d="M156 90 C152 66 150 42 155 22 C160 16 166 22 167 32 C171 54 173 72 172 90 Z" fill="#d99a9c" opacity=".75" />
          <path d="M162 86 C160 62 160 44 162 28" stroke="#b9737a" strokeWidth="1.3" fill="none" strokeLinecap="round" opacity=".6" />
          <path d="M152 96 C146 66 142 38 150 12" stroke="#5a3b22" strokeWidth="5" fill="none" strokeLinecap="round" opacity=".12" />
        </g>

        {/* rabo */}
        <g className="rb-tail" data-pivot="104 292">
          <circle cx="90" cy="300" r="10" fill={`url(#${g('fur')})`} />
          <circle cx="108" cy="304" r="9" fill={`url(#${g('fur')})`} />
          <circle cx="96" cy="282" r="10" fill={`url(#${g('fur')})`} />
          <circle cx="100" cy="294" r="17" fill={`url(#${g('fur')})`} stroke="#c9bb9e" strokeWidth=".8" />
          <circle cx="94" cy="288" r="7" fill="#fff" opacity=".8" />
          <path d="M104 300 C110 296 112 290 110 284" stroke="#cdbf9f" strokeWidth="1.2" fill="none" strokeLinecap="round" opacity=".7" />
        </g>

        {/* perna de trás */}
        <g className="rb-leg-b" data-pivot="146 306">
          <path
            d="M138 300 C130 330 132 364 138 394 C130 396 128 408 138 410 L206 410 C222 408 220 394 198 390 C178 386 164 388 160 380 C162 350 164 322 168 300 Z"
            fill={`url(#${g('furShade')})`}
            stroke="#b9a889"
            strokeWidth="1"
          />
        </g>

        {/* perna da frente */}
        <g className="rb-leg-a" data-pivot="150 306">
          <path
            d="M146 300 C138 330 140 362 146 392 C138 394 136 408 146 410 L216 410 C232 408 230 394 208 390 C188 386 172 388 168 380 C170 352 172 326 176 300 Z"
            fill={`url(#${g('fur')})`}
            stroke="#b9a889"
            strokeWidth="1"
          />
          <path
            d="M146 300 C138 330 140 362 146 392 C138 394 136 408 146 410 L216 410 C232 408 230 394 208 390 C188 386 172 388 168 380 C170 352 172 326 176 300 Z"
            fill={`url(#${g('limbShade')})`}
          />
          <path d="M176 404 L210 404" stroke="#e9a5a6" strokeWidth="3" strokeLinecap="round" opacity=".7" />
          <path d="M200 396 v10 M208 395 v11 M216 396 v10" stroke="#c9bb9e" strokeWidth="1.2" strokeLinecap="round" opacity=".9" />
          <path d="M150 304 C146 332 148 360 152 386" stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none" opacity=".55" />
        </g>

        {/* casaca (parte traseira + abas) */}
        <path
          d="M150 150 C124 160 108 200 104 252 C102 286 96 312 80 340 C104 346 132 338 156 330 C176 326 196 300 200 258 C202 214 190 172 166 152 Z"
          fill={`url(#${g('coat')})`}
          stroke="#d9bc7e"
          strokeWidth="1.6"
        />
        <path
          d="M150 150 C124 160 108 200 104 252 C102 286 96 312 80 340 C104 346 132 338 156 330 C176 326 196 300 200 258 C202 214 190 172 166 152 Z"
          fill={`url(#${g('coatVol')})`}
        />
        <path d="M128 186 C120 228 116 268 102 318" stroke="#ffb0bc" strokeWidth="5" strokeLinecap="round" fill="none" opacity=".2" />
        <path d="M142 262 C138 292 128 316 112 336" stroke="#1a0309" strokeWidth="5" strokeLinecap="round" fill="none" opacity=".35" />
        <path d="M108 300 C100 318 92 332 82 342" stroke="#d9bc7e" strokeWidth="1.2" strokeLinecap="round" fill="none" opacity=".7" />
        {/* pelo do peito */}
        <path
          d="M158 148 C140 158 134 190 136 226 C138 262 150 286 170 292 C190 290 200 262 198 232 C196 196 184 166 166 150 Z"
          fill={`url(#${g('fur')})`}
        />
        {/* colete */}
        <path
          d="M164 156 C186 172 200 214 199 256 C198 292 182 318 152 324 C140 296 138 200 164 156 Z"
          fill={`url(#${g('vest')})`}
          stroke="#d9bc7e"
          strokeWidth="1.6"
        />
        <path d="M164 156 C186 172 200 214 199 256 C198 292 182 318 152 324 C140 296 138 200 164 156 Z" fill={`url(#${g('coatVol')})`} />
        <g fill={`url(#${g('btn')})`} stroke="#5a431c" strokeWidth=".7">
          <circle cx="174" cy="204" r="4" />
          <circle cx="178" cy="228" r="4" />
          <circle cx="178" cy="252" r="4" />
          <circle cx="174" cy="276" r="4" />
        </g>
        <g fill="#fff" opacity=".85">
          <circle cx="172.8" cy="202.6" r="1.1" />
          <circle cx="176.8" cy="226.6" r="1.1" />
          <circle cx="176.8" cy="250.6" r="1.1" />
          <circle cx="172.8" cy="274.6" r="1.1" />
        </g>
        <path d="M156 244 C166 248 176 248 186 244" stroke="#d9bc7e" strokeWidth="1.4" fill="none" strokeLinecap="round" />
        {/* gravata */}
        <path d="M150 146 L180 152 L170 176 Z" fill="#fff" stroke="#cfc2a6" strokeWidth=".8" />
        <path d="M160 160 L146 150 L148 172 Z M160 160 L176 152 L174 174 Z" fill="#a8374d" />
        <circle cx="160" cy="160" r="4.4" fill="#7a2336" />
        <path d="M160 160 L146 150 M160 160 L176 152" stroke="#e08a9a" strokeWidth="1" opacity=".5" />
        <ellipse cx="166" cy="152" rx="28" ry="9" fill="#12020a" opacity=".28" />

        {/* braço de trás */}
        <g className="rb-arm-back" data-pivot="152 176">
          <path d="M150 176 C140 200 132 224 130 246" stroke="#561624" strokeWidth="16" strokeLinecap="round" fill="none" />
          <path d="M147 178 C138 202 130 224 128 246" stroke="#ff9aa8" strokeWidth="4" strokeLinecap="round" fill="none" opacity=".18" />
          <circle cx="130" cy="252" r="9" fill={`url(#${g('furShade')})`} stroke="#b9a889" strokeWidth="1" />
          <circle cx="127" cy="249" r="3.4" fill="#fff" opacity=".55" />
        </g>

        {/* cabeça */}
        <g className="rb-head" data-pivot="158 140">
          {/* orelha da frente */}
          <g className="rb-ear-front" data-pivot="158 92">
            <path
              d="M146 98 C128 78 110 50 98 22 C95 12 106 6 114 13 C140 34 166 62 178 92 Z"
              fill={`url(#${g('fur')})`}
              stroke="#b9a889"
              strokeWidth="1"
            />
            <path d="M150 92 C134 74 120 52 111 30 C112 25 117 25 120 28 C140 44 158 64 166 86 Z" fill={`url(#${g('ear')})`} opacity=".92" />
            <path d="M118 36 C134 52 148 68 158 86" stroke="#b9737a" strokeWidth="1.3" fill="none" strokeLinecap="round" opacity=".6" />
            <path d="M146 98 C128 78 110 50 98 22 C95 12 106 6 114 13" stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" opacity=".85" />
            <path d="M178 92 C166 62 140 34 114 13" stroke="#8a6f4a" strokeWidth="3.4" fill="none" strokeLinecap="round" opacity=".18" />
          </g>
          <path
            d="M132 120 C130 94 150 78 178 78 C202 78 218 92 228 110 C234 120 242 126 240 133 C238 141 226 143 214 142 C198 152 176 154 158 148 C140 142 133 132 132 120 Z"
            fill={`url(#${g('fur')})`}
            stroke="#b9a889"
            strokeWidth="1"
          />
          <path
            d="M132 120 C130 94 150 78 178 78 C202 78 218 92 228 110 C234 120 242 126 240 133 C238 141 226 143 214 142 C198 152 176 154 158 148 C140 142 133 132 132 120 Z"
            fill={`url(#${g('headShade')})`}
          />
          <path d="M150 88 C160 80 172 78 184 79 C204 80 218 92 226 106" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" fill="none" opacity=".9" />
          <ellipse cx="228" cy="128" rx="15" ry="10" fill="#fffdf6" opacity=".7" />
          <g stroke="#d6c8ac" strokeWidth="1.1" strokeLinecap="round" fill="none" opacity=".9">
            <path d="M176 148 c-3 4 -8 6 -13 6" />
            <path d="M188 150 c-2 4 -6 7 -11 8" />
            <path d="M142 124 c-4 3 -6 7 -6 11" />
            <path d="M150 140 c-4 2 -7 6 -8 10" />
          </g>
          {/* bochecha */}
          <ellipse cx="190" cy="132" rx="12" ry="7" fill="#f0b4b0" opacity=".55" />
          {/* olho */}
          <ellipse cx="203" cy="106" rx="7.6" ry="8.4" fill="#fffaf0" opacity=".9" />
          <ellipse cx="203.6" cy="106.4" rx="6.4" ry="7.4" fill={`url(#${g('iris')})`} />
          <ellipse cx="204" cy="106.8" rx="3.2" ry="4.4" fill="#0e0504" />
          <circle cx="206" cy="103.2" r="2.4" fill="#fff" />
          <circle cx="201.4" cy="110.2" r="1.2" fill="#fff" opacity=".65" />
          <path d="M194.5 104 C196 97 209 94 213 101" stroke="#3b2a22" strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M196 113 C200 117 207 117 211 112" stroke="#b9a37f" strokeWidth="1" fill="none" strokeLinecap="round" opacity=".7" />
          <path d="M194 97 C199 92 208 92 214 97" stroke="#7a6a56" strokeWidth="1.4" fill="none" strokeLinecap="round" />
          {/* nariz / boca */}
          <ellipse cx="238" cy="130" rx="5.4" ry="4.1" fill="#c87886" />
          <ellipse cx="236.6" cy="128.6" rx="2" ry="1.2" fill="#fff" opacity=".75" />
          <path d="M238 134 V138" stroke="#a8847a" strokeWidth="1.1" strokeLinecap="round" />
          <path d="M236 135 C230 144 220 144 213 141" stroke="#a8847a" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          {/* bigodes */}
          <g stroke="#9d8f7b" strokeWidth=".9" strokeLinecap="round" opacity=".85" fill="none">
            <path d="M226 128 C244 122 258 118 270 116" />
            <path d="M227 133 C246 132 260 132 272 134" />
            <path d="M225 138 C242 142 254 148 264 154" />
          </g>
        </g>

        {/* braço da frente + relógio */}
        <g className="rb-arm-front" data-pivot="170 178">
          <path d="M168 176 C186 186 206 200 222 212" stroke={`url(#${g('coat')})`} strokeWidth="16" strokeLinecap="round" fill="none" />
          <path d="M170 172 C188 182 206 196 220 207" stroke="#ff9aa8" strokeWidth="4" strokeLinecap="round" fill="none" opacity=".2" />
          <path d="M213 203 L223 217" stroke="#fffaf0" strokeWidth="11" strokeLinecap="round" />
          <path d="M214 204 L224 218" stroke={`url(#${g('gold')})`} strokeWidth="4" strokeLinecap="round" />
          <circle cx="231" cy="219" r="9.5" fill={`url(#${g('fur')})`} stroke="#b9a889" strokeWidth="1" />
          <path d="M226 224 c3 2 7 2 10 -1 M228 214 c2 -1 5 -1 7 1" stroke="#c9bb9e" strokeWidth="1" fill="none" strokeLinecap="round" />
          <circle cx="228" cy="215" r="2.6" fill="#fff" opacity=".7" />

          <g className="rb-watch" data-pivot="250 196">
            <path d="M232 218 C214 250 196 252 182 246" stroke={`url(#${g('gold')})`} strokeWidth="1.8" fill="none" strokeDasharray="1 3.2" strokeLinecap="round" />
            <circle cx="250" cy="196" r="25" fill={`url(#${g('gold')})`} />
            <circle cx="250" cy="196" r="20.5" fill={`url(#${g('face')})`} stroke="#8a6a2e" strokeWidth=".8" />
            <g stroke="#6b5126" strokeLinecap="round">
              {Array.from({ length: 12 }, (_, i) => (
                <line key={i} x1="250" y1="177.5" x2="250" y2={i % 3 === 0 ? 182 : 180} strokeWidth={i % 3 === 0 ? 1.4 : 0.8} transform={`rotate(${i * 30} 250 196)`} />
              ))}
            </g>
            <g className="pw-hour" data-pivot="250 196">
              <path d="M250 196 L250 184" stroke="#2b1d0e" strokeWidth="2.2" strokeLinecap="round" />
            </g>
            <g className="pw-minute" data-pivot="250 196">
              <path d="M250 198 L250 178" stroke="#2b1d0e" strokeWidth="1.4" strokeLinecap="round" />
            </g>
            <circle cx="250" cy="196" r="2" fill="#2b1d0e" />
            <rect x="246.5" y="167" width="7" height="5" rx="1.6" fill={`url(#${g('gold')})`} />
            <path d="M232 187 A20 20 0 0 1 247 176" stroke="#fff" strokeWidth="1.8" fill="none" opacity=".4" strokeLinecap="round" />
          </g>
        </g>
      </g>
    </>
  )

  if (asGroup) {
    return (
      <g ref={ref as React.Ref<SVGGElement>} className={`rabbit ${className ?? ''}`}>
        {content}
      </g>
    )
  }
  return (
    <svg
      ref={ref as React.Ref<SVGSVGElement>}
      className={`rabbit ${className ?? ''}`}
      viewBox="0 0 300 440"
      role="img"
      aria-label="O Coelho Branco com seu relógio de bolso"
    >
      {content}
    </svg>
  )
})

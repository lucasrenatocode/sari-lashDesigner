import { useLayoutEffect, useMemo, useRef } from 'react'
import { CARE_STEPS } from '../../data/care'
import { whatsappLink } from '../../config'
import { gsap } from '../../lib/gsap'
import { prefersReducedMotion } from '../../hooks/useReducedMotion'
import { PocketWatch } from '../art/PocketWatch'
import { RabbitPeek } from '../art/RabbitPeek'
import { rng } from '../art/scene-utils'
import { BowScatter, GrinFrame } from '../art/Studio'
import { WhatsAppIcon } from '../art/Ornaments'
import '../../styles/care.css'

/** Árvore retorcida desenhada com traços: tronco, galhos e gravetos. */
function Tree({ mirror = false }: { mirror?: boolean }) {
  return (
    <svg className={`care__tree ${mirror ? 'care__tree--r' : ''}`} viewBox="0 0 420 1000" preserveAspectRatio="xMinYMax meet" aria-hidden="true">
      <g fill="none" stroke="#12090b" strokeLinecap="round" strokeLinejoin="round">
        <path d="M60 1000 C 80 860 20 780 90 660 C 150 560 110 460 170 330 C 200 270 190 190 240 120" strokeWidth="84" />
        <path d="M120 700 C 200 660 270 690 340 620" strokeWidth="30" />
        <path d="M150 520 C 230 500 300 440 372 450" strokeWidth="24" />
        <path d="M170 360 C 240 340 280 290 340 220" strokeWidth="20" />
        <path d="M240 120 C 300 90 330 40 390 20" strokeWidth="16" />
        <path d="M340 620 C 360 600 380 590 410 596" strokeWidth="10" />
        <path d="M372 450 C 388 430 400 424 416 428" strokeWidth="8" />
      </g>
      <g fill="none" stroke="#491e28" strokeWidth="2" strokeLinecap="round" opacity=".6">
        <path d="M76 980 C 92 860 36 780 104 660 C 164 560 124 460 184 330" />
        <path d="M128 692 C 204 654 268 684 336 612" />
      </g>
    </svg>
  )
}

export function Care() {
  const root = useRef<HTMLElement>(null)
  const dots = useMemo(() => {
    const r = rng(5)
    return Array.from({ length: 22 }, () => ({ x: r() * 100, y: 10 + r() * 80, s: 2 + r() * 3, d: 5 + r() * 6, o: r() * -8 }))
  }, [])

  useLayoutEffect(() => {
    const el = root.current
    if (!el || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from('.care__head > *', {
        y: 34,
        opacity: 0,
        duration: 1,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 70%' },
      })
      const vertical = window.matchMedia('(max-width: 979px)').matches
      gsap.fromTo(
        '.care__line-fill',
        vertical ? { scaleY: 0 } : { scaleX: 0 },
        {
          ...(vertical ? { scaleY: 1 } : { scaleX: 1 }),
          ease: 'none',
          transformOrigin: vertical ? 'center top' : 'left center',
          scrollTrigger: { trigger: '.care__steps', start: 'top 80%', end: 'bottom 55%', scrub: 0.6 },
        },
      )
      gsap.from('.care__step', {
        y: 34,
        opacity: 0,
        duration: 0.9,
        stagger: 0.16,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.care__steps', start: 'top 82%' },
      })
      gsap.to('.care__bigwatch', {
        y: -80,
        rotation: 14,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
      })
      gsap.to('.care__bigwatch .pw-minute', {
        rotation: '+=900',
        transformOrigin: '100px 100px',
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
      })
      gsap.to('.care__bigwatch .pw-hour', {
        rotation: '+=75',
        transformOrigin: '100px 100px',
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
      })
    }, el)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} className="section section--dark care" id="manutencao" aria-labelledby="care-title">
      <BowScatter
        prefix="cb"
        dark
        items={[
          { l: '4%', t: '10%', w: 58, rot: -18 },
          { r: '5%', t: '6%', w: 66, rot: 14 },
          { r: '3%', t: '44%', w: 44, rot: -26, tone: 'rose' },
          { l: '2%', t: '48%', w: 46, rot: 22 },
          { r: '30%', b: '4%', w: 40, rot: 16 },
        ]}
      />
      <GrinFrame className="deco deco-grin" uid="cg" />
      <div className="care__scene" aria-hidden="true">
        <div className="care__glow" />
        <Tree />
        <Tree mirror />
        <div className="care__bigwatch">
          <PocketWatch />
        </div>
        <div className="care__hang care__hang--a">
          <PocketWatch chain size={74} ticking />
        </div>
        <div className="care__hang care__hang--b">
          <PocketWatch chain size={54} ticking minuteAngle={200} hourAngle={30} />
        </div>
        {dots.map((d, i) => (
          <span
            key={i}
            className="care__fly"
            style={{ left: `${d.x}%`, top: `${d.y}%`, width: d.s, height: d.s, animationDuration: `${d.d}s`, animationDelay: `${d.o}s` }}
          />
        ))}
      </div>

      <div className="container care__inner">
        <div className="care__head">
          <h2 className="display" id="care-title">
            Como manter seu
            <br />
            olhar <em>sempre impecável</em>
          </h2>
          <p className="care__intro">Cada técnica tem o seu ritmo. Veja como funciona a manutenção de cada uma.</p>
        </div>

        <ol className="care__steps">
          <span className="care__line" aria-hidden="true">
            <span className="care__line-fill" />
          </span>
          {CARE_STEPS.map((s) => (
            <li key={s.n} className="care__step">
              <span className="care__dot" aria-hidden="true" />
              <span className="care__n">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>

        <div className="care__foot">
          <p>Ficou com alguma dúvida sobre cuidados e manutenção? A Sari responde pelo WhatsApp.</p>
          <a className="btn btn--ghost" href={whatsappLink('Olá, Sari! Tenho uma dúvida sobre os cuidados e a manutenção dos cílios.')} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon />
            Tirar dúvida
          </a>
        </div>
      </div>

      <RabbitPeek className="care__rabbit" from="right" flip uid="care-rb" />
    </section>
  )
}
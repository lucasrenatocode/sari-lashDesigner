import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { BowScatter, RoseVine } from '../art/Studio'
import { gsap, ScrollTrigger } from '../../lib/gsap'
import { prefersReducedMotion } from '../../hooks/useReducedMotion'
import { HeroScene, SCENE } from '../art/HeroScene'
import { checkWatch, createRunCycle, getParts, initRabbit, settle } from '../art/rabbit-motion'
import { TECHNIQUES } from '../../data/techniques'
import '../../styles/hero.css'

const DESKTOP_VB = { x: 0, y: 0, w: 1600, h: 900 }
const MOBILE_VB = { x: 930, y: -250, w: 650, h: 1120 }

function useViewBox() {
  const [mobile, setMobile] = useState(() => typeof window !== 'undefined' && window.matchMedia('(max-width: 760px)').matches)
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 760px)')
    const on = () => setMobile(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return mobile ? MOBILE_VB : DESKTOP_VB
}

export function Hero() {
  const root = useRef<HTMLElement>(null)
  const vb = useViewBox()
  const minPrice = Math.min(...TECHNIQUES.map((t) => t.application))

  useLayoutEffect(() => {
    const el = root.current
    if (!el) return
    const svg = el.querySelector<SVGSVGElement>('.scene-svg')!
    const reduced = prefersReducedMotion()
    const coarse = window.matchMedia('(pointer: coarse)').matches
    const cleanups: Array<() => void> = []

    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(el)
      const leaf = q('.door-leaf')[0]
      const hinge = (leaf as unknown as SVGElement).dataset.hinge!
      const wrap = q('.rabbit-wrap')[0]
      const shrink = q('.rabbit-shrink')[0]
      const rabbit = q('.rabbit')[0]
      const parts = getParts(rabbit)!
      initRabbit(parts)

      const doorTarget = { x: SCENE.doorX, y: SCENE.groundY }
      const set = (sel: string, vars: gsap.TweenVars) => gsap.set(q(sel), vars)

      /* ---------- relógio-lua ao fundo ---------- */
      if (!reduced) {
        gsap.to(q('.moonclock-min'), { rotation: 360, duration: 240, ease: 'none', repeat: -1 })
        gsap.to(q('.moonclock-hour'), { rotation: 360, duration: 2880, ease: 'none', repeat: -1 })
      }

      /* ---------- estado final (movimento reduzido) ---------- */
      const finalState = () => {
        gsap.set(leaf, { scaleX: 0.42, svgOrigin: hinge })
        set('.door-rays', { opacity: 1 })
        set('.door-spill', { opacity: 0.9 })
        set('.door-halo', { opacity: 1 })
        gsap.set(wrap, { opacity: 0 })
      }

      if (reduced) {
        finalState()
      } else {
        /* ---------- posição inicial do coelho: fora da tela, à esquerda ---------- */
        const r = svg.getBoundingClientRect()
        const scale = Math.max(r.width / vb.w, r.height / vb.h)
        const visibleW = r.width / scale
        const visibleLeft = vb.x + (vb.w - visibleW) / 2
        const s = SCENE.rabbitScale
        const startX = visibleLeft - 230 * s - 40
        const stopX = SCENE.doorX - 95 - 248 * s // focinho a ~95u da porta
        gsap.set(wrap, { x: startX })

        const run = createRunCycle(parts, 1)

        const tl = gsap.timeline({ delay: 0.15 })
        tl.fromTo(svg, { opacity: 0, scale: 1.05 }, { opacity: 1, scale: 1, duration: 1.8, ease: 'power2.out' }, 0)
        tl.from(q('.hero__logo'), { y: 18, opacity: 0, duration: 0.8, ease: 'power3.out' }, 0.35)
        tl.from(q('.hero__line > span'), { yPercent: 115, duration: 1.1, stagger: 0.13, ease: 'power4.out' }, 0.45)
        tl.from(q('.hero__lead, .hero__cta, .hero__facts'), { y: 22, opacity: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out' }, 2.5)

        // corrida até a porta
        tl.add(() => run.play(), 0.9)
        tl.to(wrap, { x: stopX, duration: 2.7, ease: 'power1.inOut' }, 0.9)
        tl.add(() => {
          run.pause()
          settle(parts)
        }, 3.55)
        // confere o relógio
        tl.add(checkWatch(parts), 3.8)
        // a porta se abre
        tl.to(leaf, { scaleX: 0.14, svgOrigin: hinge, duration: 1.2, ease: 'power3.inOut' }, 4.9)
        tl.to(q('.door-halo'), { opacity: 1, duration: 1.2 }, 4.9)
        tl.to(q('.door-rays'), { opacity: 1, duration: 1.2 }, 5.0)
        tl.to(q('.door-spill'), { opacity: 0.9, duration: 1.2 }, 5.0)
        // o coelho encolhe e atravessa
        tl.to(parts.armFront, { rotation: 0, duration: 0.3 }, 5.7)
        tl.to(wrap, { x: `+=${60}`, duration: 0.9, ease: 'power2.in' }, 5.9)
        tl.to(
          shrink,
          { scale: 0.16, svgOrigin: `${doorTarget.x} ${doorTarget.y}`, opacity: 0, duration: 0.9, ease: 'power2.in' },
          5.9,
        )
        tl.to(leaf, { scaleX: 0.42, svgOrigin: hinge, duration: 1.4, ease: 'power2.inOut' }, 7.0)
      }

      /* ---------- parallax ---------- */
      const mouseLayers = q('.plx-mouse')
      if (!reduced && !coarse) {
        const movers = mouseLayers.map((g) => {
          const d = Number((g as unknown as SVGElement).dataset.depth)
          return {
            qx: gsap.quickTo(g, 'x', { duration: 1.2, ease: 'power3.out' }),
            qy: gsap.quickTo(g, 'y', { duration: 1.2, ease: 'power3.out' }),
            d,
          }
        })
        const move = (e: PointerEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5
          const ny = e.clientY / window.innerHeight - 0.5
          movers.forEach(({ qx, qy, d }) => {
            qx(-nx * d * 1.5)
            qy(-ny * d * 0.8)
          })
        }
        el.addEventListener('pointermove', move)
        cleanups.push(() => el.removeEventListener('pointermove', move))
      }

      if (!reduced) {
        q('.plx-scroll').forEach((g) => {
          const d = Number((g as unknown as SVGElement).dataset.depth)
          gsap.to(g, {
            y: (30 - d) * 7,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
          })
        })
        gsap.to(q('.hero__copy'), {
          y: -70,
          opacity: 0.15,
          ease: 'none',
          scrollTrigger: { trigger: el, start: '30% top', end: 'bottom top', scrub: true },
        })
      }
    }, el)

    return () => {
      cleanups.forEach((fn) => fn())
      ctx.revert()
      ScrollTrigger.refresh()
    }
  }, [vb])

  return (
    <section ref={root} className="hero" id="inicio" aria-labelledby="hero-title">
      <div className="hero__scene">
        <HeroScene viewBox={`${vb.x} ${vb.y} ${vb.w} ${vb.h}`} />
      </div>
      <div className="hero__veil" />
      <BowScatter
        prefix="hb"
        dark
        items={[
          { r: '6%', t: '9%', w: 70, rot: 18 },
          { r: '27%', t: '13%', w: 44, rot: -24 },
          { r: '13%', t: '46%', w: 56, rot: -12 },
          { l: '47%', t: '7%', w: 38, rot: 10, tone: 'rose' },
          { r: '2.5%', t: '70%', w: 50, rot: 30 },
          { l: '41%', b: '9%', w: 36, rot: 22 },
        ]}
      />
      <RoseVine className="deco deco-rose deco-rose--a" uid="hv" />

      <div className="container hero__inner">
        <div className="hero__copy">
          <img className="hero__logo" src="/images/logo-sari-duarte-lash.webp" alt="Sari Duarte Lash — estúdio de extensão de cílios" width="700" height="467" />
          <h1 className="display" id="hero-title">
            <span className="hero__line">
              <span>Realce a sua</span>
            </span>
            <span className="hero__line">
              <span>
                <em>beleza</em> em
              </span>
            </span>
            <span className="hero__line">
              <span>qualquer ocasião</span>
            </span>
          </h1>
          <p className="hero__lead">Cílios impecáveis com durabilidade, conforto e elegância.</p>
          <div className="hero__cta">
            <a className="btn" href="#tecnicas">
              Descobrir as técnicas
            </a>
            <a className="btn btn--ghost" href="#ficha">
              Agendar horário
            </a>
          </div>
          <p className="hero__facts">
            <span>
              <b>{TECHNIQUES.length}</b>&nbsp;técnicas
            </span>
            <span>
              aplicação a partir de <b>R$ {minPrice}</b>
            </span>
            <span>
              manutenção em <b>até 21 dias</b>
            </span>
          </p>
        </div>
      </div>
    </section>
  )
}

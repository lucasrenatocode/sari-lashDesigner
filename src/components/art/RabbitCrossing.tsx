import { useLayoutEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '../../lib/gsap'
import { prefersReducedMotion } from '../../hooks/useReducedMotion'
import { Rabbit } from './Rabbit'
import { createRunCycle, getParts, initRabbit, settle } from './rabbit-motion'

/**
 * Faixa de transição entre o hero (escuro) e o catálogo (claro).
 * O coelho atravessa a tela acompanhando o scroll: corre enquanto a página rola
 * e para quando ela para.
 */
export function RabbitCrossing() {
  const root = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const el = root.current
    if (!el) return
    const reduced = prefersReducedMotion()
    const ctx = gsap.context(() => {
      const holder = el.querySelector<HTMLElement>('.crossing__rabbit')!
      if (reduced) {
        gsap.set(holder, { left: '78%', xPercent: -50 })
        return
      }
      const parts = getParts(holder)!
      initRabbit(parts)
      const run = createRunCycle(parts, 1.15)
      let idleTimer: number | undefined

      gsap.fromTo(
        holder,
        { left: '-12%' },
        {
          left: '104%',
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top 92%',
            end: 'bottom 12%',
            scrub: 0.6,
            onUpdate: () => {
              run.play()
              window.clearTimeout(idleTimer)
              idleTimer = window.setTimeout(() => {
                run.pause()
                settle(parts)
              }, 140)
            },
            onLeave: () => run.pause(),
            onLeaveBack: () => run.pause(),
          },
        },
      )
    }, el)
    return () => {
      ctx.revert()
      ScrollTrigger.refresh()
    }
  }, [])

  return (
    <div ref={root} className="crossing" aria-hidden="true">
      <svg className="crossing__hedge" viewBox="0 0 1600 70" preserveAspectRatio="none">
        <path
          d="M0 0 H1600 V30 C1560 62 1500 62 1460 30 C1420 62 1360 62 1320 30 C1280 62 1220 62 1180 30 C1140 62 1080 62 1040 30 C1000 62 940 62 900 30 C860 62 800 62 760 30 C720 62 660 62 620 30 C580 62 520 62 480 30 C440 62 380 62 340 30 C300 62 240 62 200 30 C160 62 100 62 60 30 C40 52 20 56 0 40 Z"
          fill="#07130e"
        />
      </svg>
      <div className="crossing__ground" />
      <div className="crossing__rabbit">
        <Rabbit uid="cross-rb" />
      </div>
    </div>
  )
}

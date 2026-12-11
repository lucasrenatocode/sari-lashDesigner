import { useLayoutEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '../../lib/gsap'
import { prefersReducedMotion } from '../../hooks/useReducedMotion'
import { Rabbit } from './Rabbit'
import { getParts, idle, initRabbit } from './rabbit-motion'

type Props = {
  className?: string
  /** De que lado o coelho entra. */
  from?: 'left' | 'right'
  /** Os ponteiros do relógio giram conforme o scroll da seção. */
  scrubWatch?: boolean
  /** Espelha o desenho para olhar para a esquerda. */
  flip?: boolean
  uid: string
}

/**
 * Aparição discreta do Coelho Branco: desliza para dentro da cena quando a seção
 * entra na tela, respira em repouso e confere o relógio acompanhando o scroll.
 */
export function RabbitPeek({ className = '', from = 'right', scrubWatch = true, flip = false, uid }: Props) {
  const root = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const el = root.current
    if (!el) return
    const reduced = prefersReducedMotion()
    const ctx = gsap.context(() => {
      const parts = getParts(el)
      if (!parts) return
      initRabbit(parts)
      if (reduced) return
      const dir = from === 'right' ? 1 : -1
      gsap.set(el, { xPercent: 70 * dir, opacity: 0 })
      const trigger = { trigger: el, start: 'top 88%' }
      gsap.to(el, { xPercent: 0, opacity: 1, duration: 1.3, ease: 'power3.out', scrollTrigger: trigger })
      const breath = idle(parts)
      breath.pause()
      ScrollTrigger.create({ ...trigger, onEnter: () => breath.play(), onLeaveBack: () => breath.pause() })
      if (scrubWatch) {
        gsap.to(parts.minute, {
          rotation: '+=720',
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.5 },
        })
        gsap.to(parts.hour, {
          rotation: '+=60',
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.5 },
        })
      }
    }, el)
    return () => {
      ctx.revert()
    }
  }, [from, scrubWatch])

  return (
    <div ref={root} className={`rabbit-peek ${flip ? 'rabbit-peek--flip' : ''} ${className}`} aria-hidden="true">
      <Rabbit uid={uid} />
    </div>
  )
}

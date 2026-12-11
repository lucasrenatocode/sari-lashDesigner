import { gsap } from '../../lib/gsap'

/**
 * Animações do Coelho Branco, reutilizadas em todas as aparições.
 * Os pivôs vêm de `data-pivot` (coordenadas locais do desenho do coelho).
 */
export type RabbitParts = {
  body: Element
  head: Element
  earFront: Element
  earBack: Element
  legA: Element
  legB: Element
  armFront: Element
  armBack: Element
  tail: Element
  watch: Element
  hour: Element
  minute: Element
}

export function getParts(root: Element): RabbitParts | null {
  const q = (s: string) => root.querySelector(s)
  const parts = {
    body: q('.rb-body'),
    head: q('.rb-head'),
    earFront: q('.rb-ear-front'),
    earBack: q('.rb-ear-back'),
    legA: q('.rb-leg-a'),
    legB: q('.rb-leg-b'),
    armFront: q('.rb-arm-front'),
    armBack: q('.rb-arm-back'),
    tail: q('.rb-tail'),
    watch: q('.rb-watch'),
    hour: q('.rb-watch .pw-hour'),
    minute: q('.rb-watch .pw-minute'),
  }
  if (Object.values(parts).some((p) => !p)) return null
  return parts as RabbitParts
}

const pivot = (el: Element) => (el as SVGElement).dataset.pivot ?? '0 0'

/** Fixa os pivôs de rotação de todas as partes. */
export function initRabbit(parts: RabbitParts) {
  Object.values(parts).forEach((el) => {
    gsap.set(el, { svgOrigin: pivot(el) })
  })
  // ponteiros começam em 10h10, como em relojoaria
  gsap.set(parts.hour, { rotation: -60 })
  gsap.set(parts.minute, { rotation: 60 })
}

/** Ciclo de corrida em loop. Retorna a timeline (pausada). */
export function createRunCycle(parts: RabbitParts, speed = 1) {
  const step = 0.17 / speed
  const tl = gsap.timeline({ paused: true, repeat: -1, defaults: { ease: 'sine.inOut' } })
  tl.fromTo(parts.legA, { rotation: -34 }, { rotation: 36, duration: step, yoyo: true, repeat: 1 }, 0)
  tl.fromTo(parts.legB, { rotation: 36 }, { rotation: -34, duration: step, yoyo: true, repeat: 1 }, 0)
  tl.fromTo(parts.armBack, { rotation: 28 }, { rotation: -26, duration: step, yoyo: true, repeat: 1 }, 0)
  tl.fromTo(parts.armFront, { rotation: -5 }, { rotation: 5, duration: step, yoyo: true, repeat: 1 }, 0)
  tl.fromTo(parts.body, { y: 0, rotation: 5 }, { y: -9, rotation: 7, duration: step / 2, yoyo: true, repeat: 3 }, 0)
  tl.fromTo(parts.earFront, { rotation: -10 }, { rotation: 9, duration: step, yoyo: true, repeat: 1 }, 0.03)
  tl.fromTo(parts.earBack, { rotation: 6 }, { rotation: -8, duration: step, yoyo: true, repeat: 1 }, 0.06)
  tl.fromTo(parts.tail, { rotation: -8 }, { rotation: 10, duration: step / 2, yoyo: true, repeat: 3 }, 0)
  tl.to(parts.minute, { rotation: '+=360', duration: step * 4, ease: 'none' }, 0)
  return tl
}

/** Volta suavemente à pose de descanso. */
export function settle(parts: RabbitParts, duration = 0.35) {
  return gsap.to(
    [parts.legA, parts.legB, parts.armBack, parts.armFront, parts.body, parts.earFront, parts.earBack, parts.tail, parts.head],
    { rotation: 0, y: 0, duration, ease: 'power2.out', overwrite: 'auto' },
  )
}

/** Levanta o relógio, inclina a cabeça e confere a hora (ponteiros disparam). */
export function checkWatch(parts: RabbitParts) {
  const tl = gsap.timeline()
  tl.to(parts.armFront, { rotation: -26, duration: 0.45, ease: 'power2.out' }, 0)
  tl.to(parts.head, { rotation: 7, duration: 0.45, ease: 'power2.out' }, 0)
  tl.to(parts.earFront, { rotation: 12, duration: 0.5, ease: 'power2.out' }, 0)
  tl.to(parts.watch, { scale: 1.22, duration: 0.45, ease: 'back.out(2)' }, 0)
  tl.to(parts.minute, { rotation: '+=540', duration: 0.9, ease: 'power3.inOut' }, 0.1)
  tl.to(parts.hour, { rotation: '+=45', duration: 0.9, ease: 'power3.inOut' }, 0.1)
  tl.to(parts.head, { rotation: -3, duration: 0.3, ease: 'power2.inOut' }, 0.95)
  return tl
}

/** Pose de espera com respiração suave e ponteiros marcando o tempo. */
export function idle(parts: RabbitParts) {
  const tl = gsap.timeline({ repeat: -1, yoyo: true, defaults: { ease: 'sine.inOut' } })
  tl.to(parts.body, { y: -3, duration: 1.4 }, 0)
  tl.to(parts.earFront, { rotation: 3, duration: 1.8 }, 0)
  tl.to(parts.earBack, { rotation: -3, duration: 2.1 }, 0)
  return tl
}

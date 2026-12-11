import { useLayoutEffect, useRef } from 'react'
import { gsap } from '../../lib/gsap'
import { prefersReducedMotion } from '../../hooks/useReducedMotion'
import { ClockIcon, EyeIcon, FlowerIcon, HeartIcon, KeyIcon, SparkIcon } from '../art/Ornaments'
import '../../styles/experience.css'

/** Textos curtos, sem qualificações ou promessas além do que consta na tabela e no fluxo do site. */
const CARDS = [
  {
    id: 'personalizado',
    title: 'Atendimento personalizado',
    text: 'Cada cliente é única. O atendimento começa conhecendo você.',
  },
  {
    id: 'design',
    title: 'Design para cada olhar',
    text: 'Quatro técnicas, do efeito natural ao preenchimento mais marcado.',
  },
  {
    id: 'profissionalismo',
    title: 'Profissionalismo',
    text: 'Ficha de anamnese antes do atendimento e horário sempre marcado.',
  },
  {
    id: 'cuidado',
    title: 'Cuidado',
    text: 'Suas informações de saúde são tratadas com sigilo e acesso restrito.',
  },
  {
    id: 'qualidade',
    title: 'Qualidade da experiência',
    text: 'Cílios impecáveis com durabilidade, conforto e elegância.',
  },
] as const

function CardArt({ id }: { id: (typeof CARDS)[number]['id'] }) {
  switch (id) {
    case 'personalizado':
      return (
        <>
          <span className="xp__index xp__index--tl">A<HeartIcon /></span>
          <span className="xp__index xp__index--br">A<HeartIcon /></span>
          <HeartIcon className="xp__art xp__art--big" />
        </>
      )
    case 'design':
      return <EyeIcon className="xp__art" />
    case 'profissionalismo':
      return <ClockIcon className="xp__art" />
    case 'cuidado':
      return <FlowerIcon className="xp__art" />
    case 'qualidade':
      return <KeyIcon className="xp__art xp__art--wide" />
  }
}

export function Experience() {
  const root = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const el = root.current
    if (!el || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from('.xp__head > *', {
        y: 30,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 72%' },
      })
      gsap.from('.xp__card', {
        y: 50,
        opacity: 0,
        rotation: (i) => (i % 2 ? 2 : -2),
        duration: 1,
        stagger: 0.13,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.xp__grid', start: 'top 80%' },
      })
    }, el)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} className="section section--ivory xp" id="experiencia" aria-labelledby="xp-title">
      <SparkIcon className="xp__spark xp__spark--a" aria-hidden="true" />
      <SparkIcon className="xp__spark xp__spark--b" aria-hidden="true" />
      <div className="container">
        <div className="xp__head">
          <p className="eyebrow">A experiência</p>
          <h2 className="display" id="xp-title">
            Cada detalhe do atendimento, <em>pensado para você</em>
          </h2>
        </div>

        <ul className="xp__grid">
          {CARDS.map((c) => (
            <li key={c.id} className={`xp__card xp__card--${c.id}`}>
              <div className="xp__face">
                <CardArt id={c.id} />
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

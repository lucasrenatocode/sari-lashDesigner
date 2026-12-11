import { useEffect, useRef, useState } from 'react'
import { TECHNIQUES, formatBRL } from '../../data/techniques'
import { useTechnique } from '../../lib/technique-context'
import { BowScatter, RoseVine, TopHat, SignPost } from '../art/Studio'
import { ArrowIcon, CornerFlourish, DiamondIcon, KeyIcon, SpadeIcon, TeaCupIcon } from '../art/Ornaments'
import { gsap } from '../../lib/gsap'
import { prefersReducedMotion } from '../../hooks/useReducedMotion'
import '../../styles/techniques.css'

const NUMERALS = ['I', 'II', 'III', 'IV']

export function Techniques() {
  const [index, setIndex] = useState(0)
  const { setSelected } = useTechnique()
  const viewer = useRef<HTMLDivElement>(null)
  const section = useRef<HTMLElement>(null)
  const current = TECHNIQUES[index]

  const go = (i: number, scroll = false) => {
    const next = (i + TECHNIQUES.length) % TECHNIQUES.length
    setIndex(next)
    if (scroll && window.matchMedia('(max-width: 979px)').matches) {
      viewer.current?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' })
    }
  }

  const schedule = () => {
    setSelected(current.id)
    document.getElementById('ficha')?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  }

  useEffect(() => {
    const el = section.current
    if (!el || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from('.tech__head > *', {
        y: 30,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 72%' },
      })
      gsap.from('.tech__item', {
        x: -24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.09,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.tech__list', start: 'top 80%' },
      })
      gsap.from('.tech__frame', {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.tech__frame', start: 'top 85%' },
      })
      gsap.utils.toArray<HTMLElement>('.tech__orn').forEach((o, i) => {
        gsap.to(o, {
          y: (i % 2 ? -1 : 1) * 70,
          rotation: (i % 2 ? -1 : 1) * 8,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
        })
      })
    }, el)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={section} className="section section--light tech" id="tecnicas" aria-labelledby="tech-title">
      <BowScatter
        prefix="tb"
        items={[
          { l: '1%', t: '12%', w: 54, rot: -20 },
          { r: '3%', t: '8%', w: 64, rot: 16 },
          { l: '46%', t: '3%', w: 38, rot: 8 },
          { r: '2%', t: '48%', w: 46, rot: -30 },
          { l: '1%', t: '54%', w: 42, rot: 24, tone: 'rose' },
          { r: '22%', b: '3%', w: 50, rot: -12 },
        ]}
      />
      <RoseVine className="deco deco-rose deco-rose--a" uid="tv" />
      <TopHat className="deco deco-hat" uid="tt" />
      <SignPost className="deco deco-sign" />
      <div className="tech__orns" aria-hidden="true">
        <TeaCupIcon className="tech__orn tech__orn--cup" />
        <KeyIcon className="tech__orn tech__orn--key" />
        <SpadeIcon className="tech__orn tech__orn--spade" />
        <DiamondIcon className="tech__orn tech__orn--diamond" />
      </div>

      <div className="container">
        <div className="tech__head">
          <h2 className="display" id="tech-title">
            Técnicas para
            <br />
            <em>cada estilo de olhar</em>
          </h2>
          <p className="tech__intro">Do natural ao mais marcado: escolha a técnica que combina com o seu olhar.</p>
        </div>

        <div className="tech__grid">
          <div className="tech__col">
            <p className="tech__hint">Toque em uma técnica para ver a foto e os detalhes</p>
            <ul className="tech__list" aria-label="Técnicas disponíveis">
              {TECHNIQUES.map((t, i) => (
                <li key={t.id}>
                  <button
                    type="button"
                    className={`tech__item ${i === index ? 'is-active' : ''}`}
                    aria-pressed={i === index}
                    onClick={() => go(i, true)}
                  >
                    <span className="tech__num" aria-hidden="true">
                      {NUMERALS[i]}
                    </span>
                    <span className="tech__name">
                      {t.name} <em>{t.accent}</em>
                    </span>
                    <span className="tech__price">{formatBRL(t.application).replace(',00', '')}</span>
                    <ArrowIcon className="tech__chev" />
                  </button>
                </li>
              ))}
            </ul>
            <p className="tech__note">
              Valores de aplicação. A manutenção de cada técnica aparece ao lado, nos detalhes.
            </p>
          </div>

          <div className="tech__viewer" ref={viewer}>
            <div className="tech__frame">
              <CornerFlourish className="tech__corner tech__corner--tl" aria-hidden="true" />
              <CornerFlourish className="tech__corner tech__corner--tr" aria-hidden="true" />
              <CornerFlourish className="tech__corner tech__corner--bl" aria-hidden="true" />
              <CornerFlourish className="tech__corner tech__corner--br" aria-hidden="true" />

              <div className="tech__photo">
                {TECHNIQUES.map((t, i) => (
                  <img
                    key={t.id}
                    src={t.image}
                    alt={i === index ? t.imageAlt : ''}
                    aria-hidden={i !== index}
                    className={i === index ? 'is-active' : ''}
                    style={{ objectPosition: t.imagePosition }}
                    loading={i === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                  />
                ))}
                <div className="tech__counter" aria-live="polite">
                  {index + 1} de {TECHNIQUES.length}
                </div>
                <div className="tech__arrows">
                  <button type="button" onClick={() => go(index - 1)} aria-label="Técnica anterior">
                    <ArrowIcon style={{ transform: 'scaleX(-1)' }} />
                  </button>
                  <button type="button" onClick={() => go(index + 1)} aria-label="Próxima técnica">
                    <ArrowIcon />
                  </button>
                </div>
              </div>
            </div>

            <div className="tech__detail" key={current.id}>
              <h3 className="tech__title">
                {current.name} <em>{current.accent}</em>
              </h3>
              <p className="tech__desc">{current.description}</p>

              <dl className="tech__prices">
                <div>
                  <dt>Aplicação</dt>
                  <dd>{formatBRL(current.application)}</dd>
                </div>
                <div>
                  <dt>Manutenção{current.maintenanceWindow ? ` (${current.maintenanceWindow})` : ''}</dt>
                  <dd className={current.maintenance === null ? 'is-none' : ''}>
                    {current.maintenance === null ? 'Não possui manutenção' : formatBRL(current.maintenance)}
                  </dd>
                </div>
              </dl>

              <button type="button" className="btn btn--dark" onClick={schedule}>
                Agendar esse serviço
                <ArrowIcon />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

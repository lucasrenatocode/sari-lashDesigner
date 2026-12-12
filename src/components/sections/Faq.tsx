import { useLayoutEffect, useRef, useState } from 'react'
import { FAQ } from '../../data/faq'
import { whatsappLink } from '../../config'
import { gsap } from '../../lib/gsap'
import { prefersReducedMotion } from '../../hooks/useReducedMotion'
import { BowScatter, RoseVine, CastleScene } from '../art/Studio'
import { WhatsAppIcon } from '../art/Ornaments'
import { RabbitPeek } from '../art/RabbitPeek'
import '../../styles/faq.css'

/** Porta em miniatura: fechada quando o item está recolhido, entreaberta (com luz) quando aberto. */
function DoorToggle({ open }: { open: boolean }) {
  return (
    <svg className={`door-toggle ${open ? 'is-open' : ''}`} viewBox="0 0 40 56" aria-hidden="true">
      <path className="door-toggle__light" d="M7 54 V21 a13 13 0 0 1 26 0 V54 Z" />
      <path className="door-toggle__frame" d="M4 54 V20 a16 16 0 0 1 32 0 V54" />
      <g className="door-toggle__leaf">
        <path d="M7 54 V21 a13 13 0 0 1 26 0 V54 Z" />
        <circle cx="28" cy="38" r="1.9" />
      </g>
    </svg>
  )
}

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  const root = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const el = root.current
    if (!el || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from('.faq__intro > *', {
        y: 30,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 70%' },
      })
      gsap.from('.faq__item', {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.faq__list', start: 'top 80%' },
      })
      gsap.from('.faq__notice', {
        y: 40,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.faq__notice', start: 'top 88%' },
      })
    }, el)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} className="section section--sage faq" id="faq" aria-labelledby="faq-title">
      <BowScatter
        prefix="fb"
        items={[
          { l: '3%', t: '5%', w: 52, rot: -14 },
          { r: '5%', t: '30%', w: 46, rot: 24 },
          { l: '44%', t: '3%', w: 40, rot: 8, tone: 'rose' },
          { r: '3%', b: '12%', w: 56, rot: -18 },
        ]}
      />
      <RoseVine className="deco deco-rose deco-rose--a" uid="fv" />
      <CastleScene className="deco-castle" />
      <div className="container faq__grid">
        <div className="faq__intro">
          <h2 className="display" id="faq-title">
            Tire suas
            <br />
            <em>dúvidas</em>
          </h2>
          <p>Não achou o que procurava? A Sari responde direto no WhatsApp.</p>
          <a
            className="btn btn--outline-dark"
            href={whatsappLink('Olá, Sari! Tenho uma dúvida.')}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon />
            Tirar dúvida no WhatsApp
          </a>
          <RabbitPeek className="faq__rabbit" from="left" uid="faq-rb" />
        </div>

        <div className="faq__col">
          <ul className="faq__list">
            {FAQ.map((item, i) => {
              const isOpen = open === i
              return (
                <li key={item.q} className={`faq__item ${isOpen ? 'is-open' : ''}`}>
                  <h3>
                    <button
                      type="button"
                      id={`faq-q-${i}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-a-${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                    >
                      <DoorToggle open={isOpen} />
                      <span>{item.q}</span>
                      <span className="faq__plus" aria-hidden="true" />
                    </button>
                  </h3>
                  <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} className="faq__panel">
                    <div>
                      <p>{item.a}</p>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>

          <aside className="faq__notice" aria-labelledby="notice-title">
            <h3 id="notice-title">Avisos importantes</h3>
            <p className="faq__notice-sub">Para garantir um bom atendimento e organização, pedimos que leiam com atenção:</p>
            <ul>
              <li>Atendimento somente com horário marcado. (Verificar disponibilidade)</li>
              <li>Antes de confirmar o agendamento, é necessário preencher a ficha de anamnese.</li>
              <li>
                Manutenção em até 21 dias: R$ 75,00 (Brown Diamond, Black Diamond e Volume Velvet). Brazilian Glow: manutenção
                de R$ 50,00.
              </li>
            </ul>
          </aside>
        </div>
      </div>
    </section>
  )
}

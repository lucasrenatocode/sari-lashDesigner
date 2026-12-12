import { useEffect, useLayoutEffect, useRef, useState, type ChangeEvent, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { TECHNIQUES, formatBRL } from '../../data/techniques'
import { whatsappLink } from '../../config'
import { buildAnamnesisMessage } from '../../lib/anamnesis-api'
import { useTechnique } from '../../lib/technique-context'
import {
  EMPTY_FORM,
  STEP_VALIDATORS,
  maskPhone,
  maskCpf,
  type AnamnesisForm,
  type Errors,
  type YesNo,
} from '../../lib/validation'
import { gsap, ScrollTrigger } from '../../lib/gsap'
import { prefersReducedMotion } from '../../hooks/useReducedMotion'
import { FichaDoor } from '../art/FichaDoor'
import { Rabbit } from '../art/Rabbit'
import { checkWatch, getParts, initRabbit, createRunCycle, settle } from '../art/rabbit-motion'
import { BowScatter, RoseVine } from '../art/Studio'
import { ArrowIcon, WhatsAppIcon, BowIcon } from '../art/Ornaments'
import '../../styles/anamnesis.css'

const STEPS = [
  { key: 'voce', title: 'Você', hint: 'Seus dados e a técnica que deseja' },
  { key: 'saude', title: 'Saúde', hint: 'Tratamentos, alergias e condições' },
  { key: 'rotina', title: 'Rotina', hint: 'Hábitos e cuidados do dia a dia' },
  { key: 'confirmacao', title: 'Confirmação', hint: 'Última porta antes de entrar' },
] as const

/** Posição final da folha da porta em cada etapa (1 = fechada, ~0.12 = escancarada). */
const DOOR_BY_STEP = [0.8, 0.66, 0.52, 0.38]

/* ---------------- campos reutilizáveis ---------------- */
function Field({
  id,
  label,
  error,
  hint,
  children,
  optional,
}: {
  id: string
  label: string
  error?: string
  hint?: string
  children: ReactNode
  optional?: boolean
}) {
  return (
    <div className={`field ${error ? 'has-error' : ''}`}>
      <label htmlFor={id}>
        {label}
        {optional && <span className="field__opt"> · opcional</span>}
      </label>
      {children}
      {hint && !error && (
        <p className="field__hint" id={`${id}-hint`}>
          {hint}
        </p>
      )}
      {error && (
        <p className="field__error" id={`${id}-err`} role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

function YesNoField({
  name,
  legend,
  value,
  onChange,
  error,
  detail,
}: {
  name: keyof AnamnesisForm
  legend: string
  value: YesNo
  onChange: (v: YesNo) => void
  error?: string
  detail?: ReactNode
}) {
  return (
    <fieldset className={`yn ${error ? 'has-error' : ''}`} aria-describedby={error ? `${name}-err` : undefined}>
      <legend>{legend}</legend>
      <div className="yn__opts">
        {(['sim', 'nao'] as const).map((v) => (
          <label key={v} className={`yn__opt ${value === v ? 'is-on' : ''}`}>
            <input
              type="radio"
              name={name}
              value={v}
              checked={value === v}
              onChange={() => onChange(v)}
              data-field={name}
              aria-invalid={!!error}
            />
            <span>{v === 'sim' ? 'Sim' : 'Não'}</span>
          </label>
        ))}
      </div>
      {error && (
        <p className="field__error" id={`${name}-err`} role="alert">
          {error}
        </p>
      )}
      {detail && <div className={`yn__detail ${value === 'sim' ? 'is-open' : ''}`}>{<div>{value === 'sim' ? detail : null}</div>}</div>}
    </fieldset>
  )
}

/* ---------------- seção ---------------- */
export function Anamnesis() {
  const { selected } = useTechnique()
  const [form, setForm] = useState<AnamnesisForm>(EMPTY_FORM)
  const [errors, setErrors] = useState<Errors>({})
  const [step, setStep] = useState(0)
  const [status, setStatus] = useState<'idle' | 'done'>('idle')
  const [waMessage, setWaMessage] = useState('')

  const root = useRef<HTMLElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const doorSvg = useRef<SVGSVGElement>(null)
  const rabbitBox = useRef<HTMLDivElement>(null)
  const lastView = useRef('0-idle') // etapa/estado já tratados (imune ao StrictMode do dev)
  const wave = useRef<gsap.core.Timeline | null>(null)

  // técnica escolhida no catálogo → pré-seleciona
  useEffect(() => {
    if (selected) setForm((f) => ({ ...f, technique: selected }))
  }, [selected])

  const set = <K extends keyof AnamnesisForm>(key: K, value: AnamnesisForm[K]) => {
    setForm((f) => ({ ...f, [key]: value }))
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }))
  }
  const text = (key: keyof AnamnesisForm) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    set(key, e.target.value as never)

  /* ---------- navegação ---------- */
  const focusFirstError = (errs: Errors) => {
    const first = Object.keys(errs)[0]
    requestAnimationFrame(() => {
      const el =
        root.current?.querySelector<HTMLElement>(`#f-${first}`) ??
        root.current?.querySelector<HTMLElement>(`[data-field="${first}"]`)
      el?.focus()
    })
  }

  const next = () => {
    const errs = STEP_VALIDATORS[step](form)
    setErrors(errs)
    if (Object.keys(errs).length) return focusFirstError(errs)
    setStep((s) => Math.min(s + 1, STEPS.length - 1))
  }
  const back = () => {
    setErrors({})
    setStep((s) => Math.max(s - 1, 0))
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (status !== 'idle') return
    if (step < STEPS.length - 1) return next()
    // revalida tudo antes de enviar
    for (let i = 0; i < STEP_VALIDATORS.length; i++) {
      const errs = STEP_VALIDATORS[i](form)
      if (Object.keys(errs).length) {
        setErrors(errs)
        setStep(i)
        return focusFirstError(errs)
      }
    }
    const link = whatsappLink(buildAnamnesisMessage(form))
    setWaMessage(buildAnamnesisMessage(form))
    setForm(EMPTY_FORM)
    setStatus('done')
    // abre o WhatsApp em nova aba; o site continua nesta aba. Se o navegador bloquear, o botão da tela final faz o mesmo.
    const win = window.open(link, '_blank')
    if (win) win.opener = null
  }

  // foco no título da etapa ao trocar de etapa
  useEffect(() => {
    const key = `${step}-${status}`
    if (lastView.current === key) return
    lastView.current = key
    heading.current?.focus({ preventScroll: true })
    const top = root.current?.querySelector('.anm__card')?.getBoundingClientRect().top ?? 0
    if (top < 80 || top > window.innerHeight * 0.6) {
      root.current?.querySelector('.anm__card')?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' })
    }
  }, [step, status])

  /* ---------- animação: coelho acena e a porta acompanha o progresso ---------- */
  useLayoutEffect(() => {
    const el = root.current
    if (!el) return
    const reduced = prefersReducedMotion()
    const door = doorSvg.current!
    const leaf = door.querySelector<SVGGElement>('.fd-leaf')!
    const hinge = leaf.dataset.hinge!
    const parts = getParts(rabbitBox.current!)!
    const ctx = gsap.context(() => {
      initRabbit(parts)
      gsap.set(leaf, { scaleX: DOOR_BY_STEP[0], svgOrigin: hinge })
      if (reduced) return
      gsap.set(rabbitBox.current, { opacity: 0, x: -40 })
      ScrollTrigger.create({
        trigger: stage.current,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          gsap.to(rabbitBox.current, { opacity: 1, x: 0, duration: 1.1, ease: 'power3.out' })
          // acena chamando a visitante
          wave.current = gsap
            .timeline({ repeat: -1, repeatDelay: 1.2, delay: 1 })
            .to(parts.armFront, { rotation: -48, duration: 0.45, ease: 'power2.out' })
            .to(parts.armFront, { rotation: -22, duration: 0.3, yoyo: true, repeat: 3, ease: 'sine.inOut' })
            .to(parts.armFront, { rotation: 0, duration: 0.5, ease: 'power2.inOut' })
            .to(parts.earFront, { rotation: 8, duration: 0.25, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 0.2)
            .add(checkWatch(parts), '+=0.4')
        },
      })
      gsap.from('.anm__intro > *', {
        y: 30,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 68%' },
      })
      gsap.from('.anm__card', {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.anm__card', start: 'top 90%' },
      })
    }, el)
    return () => {
      wave.current?.kill()
      ctx.revert()
    }
  }, [])

  // a porta se abre um pouco mais a cada etapa concluída
  useEffect(() => {
    const leaf = doorSvg.current?.querySelector<SVGGElement>('.fd-leaf')
    if (!leaf || status === 'done') return
    const hinge = leaf.dataset.hinge!
    gsap.to(leaf, {
      scaleX: DOOR_BY_STEP[step],
      svgOrigin: hinge,
      duration: prefersReducedMotion() ? 0 : 0.9,
      ease: 'power3.inOut',
    })
  }, [step, status])

  // sucesso: a porta se escancara e o coelho atravessa
  useEffect(() => {
    if (status !== 'done') return
    const door = doorSvg.current!
    const leaf = door.querySelector<SVGGElement>('.fd-leaf')!
    const hinge = leaf.dataset.hinge!
    const box = rabbitBox.current!
    const parts = getParts(box)!
    wave.current?.kill()
    if (prefersReducedMotion()) {
      gsap.set(leaf, { scaleX: 0.12, svgOrigin: hinge })
      gsap.set(door.querySelectorAll('.fd-rays, .fd-spill, .fd-halo'), { opacity: 1 })
      gsap.set(box, { opacity: 0 })
      return
    }
    settle(parts, 0.2)
    const run = createRunCycle(parts, 1)
    const doorRect = door.getBoundingClientRect()
    const rabRect = box.getBoundingClientRect()
    const dx = doorRect.left + doorRect.width * (250 / 420) - (rabRect.left + rabRect.width * 0.5)
    const tl = gsap.timeline()
    tl.to(leaf, { scaleX: 0.12, svgOrigin: hinge, duration: 1.3, ease: 'power3.inOut' }, 0)
    tl.to(door.querySelectorAll('.fd-rays, .fd-spill'), { opacity: 1, duration: 1.2 }, 0.1)
    tl.to(door.querySelector('.fd-halo'), { opacity: 1, duration: 1.2 }, 0.1)
    tl.add(() => run.play(), 0.6)
    tl.to(box, { x: dx, duration: 1.6, ease: 'power1.inOut' }, 0.6)
    tl.to(box, { scale: 0.18, opacity: 0, transformOrigin: '50% 100%', duration: 0.7, ease: 'power2.in' }, 2.0)
    tl.add(() => run.pause(), 2.7)
  }, [status])

  /* ---------- render ---------- */
  const err = errors
  const s = STEPS[step]

  type DetailCfg = { key: keyof AnamnesisForm; label: string; optional?: boolean }
  const yn = (name: keyof AnamnesisForm, legend: string, d?: DetailCfg) => (
    <YesNoField
      key={name}
      name={name}
      legend={legend}
      value={form[name] as YesNo}
      onChange={(v) => set(name, v as never)}
      error={err[name]}
      detail={
        d && (
          <Field id={`f-${d.key}`} label={d.label} optional={d.optional} error={err[d.key]}>
            <textarea
              id={`f-${d.key}`}
              rows={2}
              maxLength={300}
              value={form[d.key] as string}
              onChange={text(d.key)}
              aria-invalid={!!err[d.key]}
              aria-describedby={err[d.key] ? `f-${d.key}-err` : undefined}
            />
          </Field>
        )
      }
    />
  )

  const check = (name: 'consentTruth' | 'consentCare' | 'consentData' | 'consentPhoto', label: ReactNode) => (
    <div className={`check ${err[name] ? 'has-error' : ''}`} key={name}>
      <label>
        <input
          id={`f-${name}`}
          type="checkbox"
          checked={form[name]}
          onChange={(e) => set(name, e.target.checked as never)}
          aria-invalid={!!err[name]}
          aria-describedby={err[name] ? `f-${name}-err` : undefined}
        />
        <span className="check__box" aria-hidden="true" />
        <span>{label}</span>
      </label>
      {err[name] && (
        <p className="field__error" id={`f-${name}-err`} role="alert">
          {err[name]}
        </p>
      )}
    </div>
  )

  return (
    <section ref={root} className="section section--dark anm" id="ficha" aria-labelledby="anm-title">
      <BowScatter
        prefix="ab"
        dark
        items={[
          { l: '3%', t: '5%', w: 52, rot: -16 },
          { r: '4%', t: '4%', w: 60, rot: 18 },
          { l: '44%', t: '2%', w: 38, rot: 8, tone: 'rose' },
          { r: '2%', b: '8%', w: 54, rot: -24 },
          { l: '34%', b: '3%', w: 40, rot: 20 },
        ]}
      />
      <RoseVine className="deco deco-rose deco-rose--a" uid="av" />
      <div className="anm__bg" aria-hidden="true" />
      <div className="container anm__grid">
        <div className="anm__left">
          <div className="anm__intro">
            <p className="eyebrow">Ficha de anamnese</p>
            <h2 className="display" id="anm-title">
              Antes de entrar, <em>queremos conhecer você.</em>
            </h2>
            <p className="anm__lead">
              Responda com calma. A ficha leva poucos minutos e ajuda a Sari a cuidar do seu atendimento com segurança. Ela
              precisa ser preenchida antes da confirmação do horário.
            </p>
          </div>

          <div className="anm__stage" ref={stage}>
            <FichaDoor ref={doorSvg} />
            <div className="anm__rabbit" ref={rabbitBox}>
              <Rabbit uid="anm-rb" />
            </div>
          </div>
        </div>

        <div className="anm__card" aria-live="polite">
          {status === 'done' ? (
            <div className="anm__done" role="status">
              <span className="anm__seal" aria-hidden="true">
                <BowIcon uid="anm-seal" />
              </span>
              <h3 ref={heading} tabIndex={-1}>
                Ficha pronta. A porta está aberta.
              </h3>
              <p>Abrimos o WhatsApp com a sua ficha pronta. Se não abriu, use o botão abaixo.</p>
              <p className="anm__done-note">
                As suas respostas já estão escritas na mensagem. Revise e aperte enviar: elas só chegam à Sari depois que você enviar.
              </p>
              <a className="btn" href={whatsappLink(waMessage)} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon />
                Enviar ficha pelo WhatsApp
              </a>
            </div>
          ) : (
            <form onSubmit={submit} noValidate autoComplete="on">
              <ol className="anm__steps" aria-label="Etapas da ficha">
                {STEPS.map((st, i) => (
                  <li key={st.key} className={i === step ? 'is-current' : i < step ? 'is-done' : ''} aria-current={i === step ? 'step' : undefined}>
                    <span>{i < step ? '✓' : i + 1}</span>
                    {st.title}
                  </li>
                ))}
              </ol>
              <div className="anm__bar" aria-hidden="true">
                <span style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} />
              </div>

              <div className="anm__step-head">
                <h3 ref={heading} tabIndex={-1}>
                  {step === 0 && 'Quem é você?'}
                  {step === 1 && 'Sua saúde'}
                  {step === 2 && 'Sua rotina'}
                  {step === 3 && 'Confirmações'}
                </h3>
                <p>{s.hint}</p>
              </div>

              {/* ----------- ETAPA 1 ----------- */}
              {step === 0 && (
                <div className="anm__fields">
                  <Field id="f-fullName" label="Nome completo" error={err.fullName}>
                    <input
                      id="f-fullName"
                      type="text"
                      autoComplete="name"
                      value={form.fullName}
                      onChange={text('fullName')}
                      aria-invalid={!!err.fullName}
                      aria-describedby={err.fullName ? 'f-fullName-err' : undefined}
                      maxLength={120}
                      placeholder="Seu nome e sobrenome"
                    />
                  </Field>
                  <div className="anm__row">
                    <Field id="f-age" label="Idade" error={err.age}>
                      <input
                        id="f-age"
                        type="text"
                        inputMode="numeric"
                        autoComplete="off"
                        value={form.age}
                        onChange={(e) => set('age', e.target.value.replace(/\D/g, '').slice(0, 3))}
                        aria-invalid={!!err.age}
                        aria-describedby={err.age ? 'f-age-err' : undefined}
                        placeholder="Ex.: 28"
                      />
                    </Field>
                    <Field id="f-phone" label="Telefone / WhatsApp" error={err.phone}>
                      <input
                        id="f-phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel-national"
                        value={form.phone}
                        onChange={(e) => set('phone', maskPhone(e.target.value))}
                        aria-invalid={!!err.phone}
                        aria-describedby={err.phone ? 'f-phone-err' : undefined}
                        placeholder="(00) 00000-0000"
                      />
                    </Field>
                  </div>
                  <Field id="f-technique" label="Técnica de interesse" error={err.technique}>
                    <select
                      id="f-technique"
                      value={form.technique}
                      onChange={text('technique')}
                      aria-invalid={!!err.technique}
                      aria-describedby={err.technique ? 'f-technique-err' : undefined}
                    >
                      <option value="">Selecione</option>
                      {TECHNIQUES.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.name} {t.accent} · {formatBRL(t.application)}
                        </option>
                      ))}
                      <option value="indefinida">Ainda não sei</option>
                    </select>
                  </Field>
                  <Field
                    id="f-preferredSchedule"
                    label="Preferência de dia e horário"
                    optional
                    error={err.preferredSchedule}
                    hint="Ex.: terças à tarde. A confirmação é combinada com a Sari."
                  >
                    <input
                      id="f-preferredSchedule"
                      type="text"
                      value={form.preferredSchedule}
                      onChange={text('preferredSchedule')}
                      maxLength={120}
                      aria-invalid={!!err.preferredSchedule}
                    />
                  </Field>
                  <Field id="f-email" label="E-mail" optional error={err.email}>
                    <input
                      id="f-email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={text('email')}
                      maxLength={120}
                      aria-invalid={!!err.email}
                    />
                  </Field>
                  <Field id="f-address" label="Endereço" optional error={err.address}>
                    <input id="f-address" type="text" autoComplete="street-address" value={form.address} onChange={text('address')} maxLength={160} />
                  </Field>
                  <div className="anm__row">
                    <Field id="f-rg" label="RG" optional error={err.rg}>
                      <input id="f-rg" type="text" autoComplete="off" value={form.rg} onChange={text('rg')} maxLength={20} aria-invalid={!!err.rg} />
                    </Field>
                    <Field id="f-cpf" label="CPF" optional error={err.cpf}>
                      <input
                        id="f-cpf"
                        type="text"
                        inputMode="numeric"
                        autoComplete="off"
                        value={form.cpf}
                        onChange={(e) => set('cpf', maskCpf(e.target.value))}
                        aria-invalid={!!err.cpf}
                        placeholder="000.000.000-00"
                      />
                    </Field>
                  </div>
                  <Field id="f-howFound" label="Como nos conheceu?" optional error={err.howFound} hint="Ex.: Instagram, indicação de uma amiga…">
                    <input id="f-howFound" type="text" value={form.howFound} onChange={text('howFound')} maxLength={80} />
                  </Field>
                </div>
              )}

              {/* ----------- ETAPA 2: SAÚDE ----------- */}
              {step === 1 && (
                <div className="anm__fields">
                  {yn('medicalTreatment', 'Está em tratamento médico?', { key: 'medicalTreatmentDetails', label: 'Qual tratamento?' })}
                  {yn('recentEyeProcedure', 'Fez algum procedimento recente nos olhos?', { key: 'recentEyeProcedureDetails', label: 'Qual procedimento e quando?' })}
                  {yn('hasAllergy', 'Possui alergia a esmaltes, cosméticos, cianoacrilato ou outra?', { key: 'allergyDetails', label: 'Quais alergias você tem?' })}
                  {yn('eyeCondition', 'Possui glaucoma, blefarite ou algum outro problema ocular?', { key: 'eyeConditionDetails', label: 'Qual problema ocular?' })}
                  {yn('eyeSensitivity', 'Possui sensibilidade na região dos olhos?', { key: 'eyeSensitivityDetails', label: 'Se quiser, conte mais', optional: true })}
                  {yn('allergicReaction', 'Já teve reação alérgica em procedimentos estéticos?', { key: 'allergicReactionDetails', label: 'Se quiser, conte mais', optional: true })}
                  {yn('cancer', 'Tem ou já teve algum tipo de câncer?')}
                  {yn('thyroid', 'Tem problema de tireoide?')}
                  {yn('circulatory', 'Tem problema circulatório?')}
                  {yn('pregnant', 'Está gestante?')}
                  {yn('breastfeeding', 'Está amamentando?')}
                  <Field id="f-otherProblem" label="Algum outro problema que seja necessário nos informar?" optional error={err.otherProblem}>
                    <textarea id="f-otherProblem" rows={3} maxLength={300} value={form.otherProblem} onChange={text('otherProblem')} />
                  </Field>
                </div>
              )}

              {/* ----------- ETAPA 3: ROTINA ----------- */}
              {step === 2 && (
                <div className="anm__fields">
                  {yn('hadLashExtension', 'Já realizou extensão de cílios anteriormente?')}
                  {yn('usesEyeProduct', 'Está utilizando algum produto ou medicamento na região dos olhos?', { key: 'eyeProductDetails', label: 'Qual produto ou medicamento?' })}
                  {yn('wearsMascara', 'Está de rímel hoje?')}
                  {yn('contactLenses', 'Usa lente de contato?')}
                  <YesNoField
                    name="sleepsOnSide"
                    legend="Tem costume de dormir de lado?"
                    value={form.sleepsOnSide}
                    onChange={(v) => set('sleepsOnSide', v)}
                    error={err.sleepsOnSide}
                    detail={
                      <div className={`yn ${err.sleepSide ? 'has-error' : ''}`}>
                        <p className="yn__sub">Qual lado?</p>
                        <div className="yn__opts">
                          {(['esquerdo', 'direito', 'ambos'] as const).map((v) => (
                            <label key={v} className={`yn__opt ${form.sleepSide === v ? 'is-on' : ''}`}>
                              <input type="radio" name="sleepSide" value={v} checked={form.sleepSide === v} onChange={() => set('sleepSide', v)} data-field="sleepSide" />
                              <span>{v === 'esquerdo' ? 'Esquerdo' : v === 'direito' ? 'Direito' : 'Ambos'}</span>
                            </label>
                          ))}
                        </div>
                        {err.sleepSide && (
                          <p className="field__error" id="sleepSide-err" role="alert">
                            {err.sleepSide}
                          </p>
                        )}
                      </div>
                    }
                  />
                </div>
              )}

              {/* ----------- ETAPA 4: CONFIRMAÇÕES ----------- */}
              {step === 3 && (
                <div className="anm__fields">
                  {check('consentTruth', 'Declaro que as informações fornecidas são verdadeiras, não cabendo à profissional qualquer responsabilidade por informações omitidas.')}
                  {check('consentCare', 'Comprometo-me a seguir todos os cuidados necessários após o procedimento.')}
                  {check(
                    'consentData',
                    <>
                      Autorizo o tratamento dos meus dados para fins de atendimento e segurança do procedimento, conforme a{' '}
                      <Link to="/privacidade" target="_blank" rel="noopener">
                        política de privacidade
                      </Link>
                      .
                    </>,
                  )}
                  {check('consentPhoto', 'Opcional: autorizo o registro fotográfico do trabalho (antes e depois) para documentação e divulgação em redes sociais e materiais publicitários, sem custo. Posso mudar de ideia quando quiser.')}

                  <p className="anm__legal">
                    Estas são informações de saúde, consideradas dados pessoais sensíveis. Elas seguem direto para o WhatsApp da Sari, são
                    usadas só para o seu atendimento e não servem para diagnóstico nem para liberar ou negar procedimentos
                    automaticamente: a avaliação é sempre feita pela Sari.
                  </p>
                </div>
              )}

              <div className="anm__nav">
                {step > 0 ? (
                  <button type="button" className="btn btn--ghost" onClick={back}>
                    Voltar
                  </button>
                ) : (
                  <span />
                )}
                {step < STEPS.length - 1 ? (
                  <button type="submit" className="btn">
                    Continuar
                    <ArrowIcon />
                  </button>
                ) : (
                  <button type="submit" className="btn">
                    Concluir ficha
                    <ArrowIcon />
                  </button>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

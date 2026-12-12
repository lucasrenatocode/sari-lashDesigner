import { TECHNIQUES } from '../data/techniques'

export type YesNo = 'sim' | 'nao' | ''

export type SleepSide = 'esquerdo' | 'direito' | 'ambos' | ''

export type AnamnesisForm = {
  fullName: string
  age: string
  phone: string
  email: string
  address: string
  rg: string
  cpf: string
  howFound: string
  technique: string
  preferredSchedule: string
  // avaliação
  medicalTreatment: YesNo
  medicalTreatmentDetails: string
  recentEyeProcedure: YesNo
  recentEyeProcedureDetails: string
  hasAllergy: YesNo
  allergyDetails: string
  eyeCondition: YesNo
  eyeConditionDetails: string
  eyeSensitivity: YesNo
  eyeSensitivityDetails: string
  allergicReaction: YesNo
  allergicReactionDetails: string
  cancer: YesNo
  thyroid: YesNo
  circulatory: YesNo
  pregnant: YesNo
  breastfeeding: YesNo
  otherProblem: string
  // rotina
  hadLashExtension: YesNo
  usesEyeProduct: YesNo
  eyeProductDetails: string
  wearsMascara: YesNo
  contactLenses: YesNo
  sleepsOnSide: YesNo
  sleepSide: SleepSide
  // confirmações
  consentTruth: boolean
  consentCare: boolean
  consentData: boolean
  consentPhoto: boolean
}

export const EMPTY_FORM: AnamnesisForm = {
  fullName: '',
  age: '',
  phone: '',
  email: '',
  address: '',
  rg: '',
  cpf: '',
  howFound: '',
  technique: '',
  preferredSchedule: '',
  medicalTreatment: '',
  medicalTreatmentDetails: '',
  recentEyeProcedure: '',
  recentEyeProcedureDetails: '',
  hasAllergy: '',
  allergyDetails: '',
  eyeCondition: '',
  eyeConditionDetails: '',
  eyeSensitivity: '',
  eyeSensitivityDetails: '',
  allergicReaction: '',
  allergicReactionDetails: '',
  cancer: '',
  thyroid: '',
  circulatory: '',
  pregnant: '',
  breastfeeding: '',
  otherProblem: '',
  hadLashExtension: '',
  usesEyeProduct: '',
  eyeProductDetails: '',
  wearsMascara: '',
  contactLenses: '',
  sleepsOnSide: '',
  sleepSide: '',
  consentTruth: false,
  consentCare: false,
  consentData: false,
  consentPhoto: false,
}

export type Errors = Partial<Record<keyof AnamnesisForm, string>>

export const TECHNIQUE_VALUES = [...TECHNIQUES.map((t) => t.id), 'indefinida'] as string[]

/* ---------- utilidades ---------- */
export const onlyDigits = (v: string) => v.replace(/\D/g, '')

/** Normaliza para DDD + número (10 ou 11 dígitos), removendo o +55 se vier. */
export function normalizePhone(v: string) {
  let d = onlyDigits(v)
  if ((d.length === 12 || d.length === 13) && d.startsWith('55')) d = d.slice(2)
  return d
}

export function maskPhone(v: string) {
  const d = onlyDigits(v).slice(0, 11)
  if (d.length <= 2) return d.length ? `(${d}` : ''
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`
}

export function maskCpf(v: string) {
  const d = onlyDigits(v).slice(0, 11)
  if (d.length <= 3) return d
  if (d.length <= 6) return `${d.slice(0, 3)}.${d.slice(3)}`
  if (d.length <= 9) return `${d.slice(0, 3)}.${d.slice(3, 6)}.${d.slice(6)}`
  return `${d.slice(0, 3)}.${d.slice(3, 6)}.${d.slice(6, 9)}-${d.slice(9)}`
}

function validCpf(raw: string) {
  const d = onlyDigits(raw)
  if (d.length !== 11 || /^(\d)\1{10}$/.test(d)) return false
  const dv = (len: number) => {
    let sum = 0
    for (let i = 0; i < len; i++) sum += Number(d[i]) * (len + 1 - i)
    const r = (sum * 10) % 11
    return r === 10 ? 0 : r
  }
  return dv(9) === Number(d[9]) && dv(10) === Number(d[10])
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const NAME_RE = /^[\p{L}][\p{L}\s'.-]*$/u

/* ---------- validação por etapa ---------- */
export function validateStep1(f: AnamnesisForm): Errors {
  const e: Errors = {}
  const name = f.fullName.trim().replace(/\s+/g, ' ')
  const words = name.split(' ').filter((w) => w.replace(/[^\p{L}]/gu, '').length >= 2)
  if (!name) e.fullName = 'Informe seu nome completo.'
  else if (name.length < 5 || words.length < 2) e.fullName = 'Digite nome e sobrenome.'
  else if (name.length > 120) e.fullName = 'O nome está muito longo.'
  else if (!NAME_RE.test(name)) e.fullName = 'Use apenas letras no nome.'

  const age = Number(f.age)
  if (!f.age.trim()) e.age = 'Informe sua idade.'
  else if (!/^\d{1,3}$/.test(f.age.trim()) || !Number.isInteger(age)) e.age = 'Digite apenas números.'
  else if (age < 12 || age > 100) e.age = 'Informe uma idade válida.'

  const phone = normalizePhone(f.phone)
  if (!f.phone.trim()) e.phone = 'Informe seu telefone com DDD.'
  else if (phone.length < 10 || phone.length > 11) e.phone = 'Digite o DDD e o número completo.'
  else if (Number(phone.slice(0, 2)) < 11) e.phone = 'DDD inválido.'
  else if (phone.length === 11 && phone[2] !== '9') e.phone = 'Celulares começam com 9 depois do DDD.'

  if (!f.technique) e.technique = 'Escolha uma técnica ou "Ainda não sei".'
  else if (!TECHNIQUE_VALUES.includes(f.technique)) e.technique = 'Escolha uma opção da lista.'

  if (f.preferredSchedule.length > 120) e.preferredSchedule = 'Use até 120 caracteres.'

  // campos opcionais: só validam se preenchidos
  if (f.email.trim() && (!EMAIL_RE.test(f.email.trim()) || f.email.length > 120)) e.email = 'Digite um e-mail válido.'
  if (f.address.length > 160) e.address = 'Use até 160 caracteres.'
  if (f.howFound.length > 80) e.howFound = 'Use até 80 caracteres.'
  if (f.rg.trim() && !/^[0-9A-Za-z.\-\s]{5,20}$/.test(f.rg.trim())) e.rg = 'Confira o número do RG.'
  if (f.cpf.trim() && !validCpf(f.cpf)) e.cpf = 'CPF inválido. Confira os números.'
  return e
}

const required = (v: YesNo) => (v ? undefined : 'Selecione Sim ou Não.')

function detail(value: string, needed: boolean, label: string): string | undefined {
  const t = value.trim()
  if (needed && t.length < 2) return label
  if (t.length > 300) return 'Use até 300 caracteres.'
  return undefined
}

export function validateStep2(f: AnamnesisForm): Errors {
  const e: Errors = {}
  e.medicalTreatment = required(f.medicalTreatment)
  e.recentEyeProcedure = required(f.recentEyeProcedure)
  e.hasAllergy = required(f.hasAllergy)
  e.eyeCondition = required(f.eyeCondition)
  e.eyeSensitivity = required(f.eyeSensitivity)
  e.allergicReaction = required(f.allergicReaction)
  e.cancer = required(f.cancer)
  e.thyroid = required(f.thyroid)
  e.circulatory = required(f.circulatory)
  e.pregnant = required(f.pregnant)
  e.breastfeeding = required(f.breastfeeding)

  e.medicalTreatmentDetails = detail(f.medicalTreatmentDetails, f.medicalTreatment === 'sim', 'Conte qual tratamento você faz.')
  e.recentEyeProcedureDetails = detail(f.recentEyeProcedureDetails, f.recentEyeProcedure === 'sim', 'Conte qual procedimento foi feito.')
  e.allergyDetails = detail(f.allergyDetails, f.hasAllergy === 'sim', 'Conte quais alergias você tem.')
  e.eyeConditionDetails = detail(f.eyeConditionDetails, f.eyeCondition === 'sim', 'Conte qual problema ocular você tem.')
  e.eyeSensitivityDetails = detail(f.eyeSensitivityDetails, false, '')
  e.allergicReactionDetails = detail(f.allergicReactionDetails, false, '')
  e.otherProblem = detail(f.otherProblem, false, '')
  return clean(e)
}

export function validateStep3(f: AnamnesisForm): Errors {
  const e: Errors = {}
  e.hadLashExtension = required(f.hadLashExtension)
  e.usesEyeProduct = required(f.usesEyeProduct)
  e.wearsMascara = required(f.wearsMascara)
  e.contactLenses = required(f.contactLenses)
  e.sleepsOnSide = required(f.sleepsOnSide)
  e.eyeProductDetails = detail(f.eyeProductDetails, f.usesEyeProduct === 'sim', 'Conte qual produto ou medicamento você usa.')
  if (f.sleepsOnSide === 'sim' && !f.sleepSide) e.sleepSide = 'Escolha o lado.'
  return clean(e)
}

export function validateStep4(f: AnamnesisForm): Errors {
  const e: Errors = {}
  if (!f.consentTruth) e.consentTruth = 'Confirme que as informações são verdadeiras.'
  if (!f.consentCare) e.consentCare = 'Confirme o compromisso com os cuidados após o procedimento.'
  if (!f.consentData) e.consentData = 'Para continuar, autorize o tratamento dos dados.'
  return e
}

function clean(e: Errors): Errors {
  ;(Object.keys(e) as (keyof AnamnesisForm)[]).forEach((k) => {
    if (!e[k]) delete e[k]
  })
  return e
}

export const STEP_VALIDATORS = [validateStep1, validateStep2, validateStep3, validateStep4]

export function validateAll(f: AnamnesisForm): Errors {
  return { ...validateStep1(f), ...validateStep2(f), ...validateStep3(f), ...validateStep4(f) }
}

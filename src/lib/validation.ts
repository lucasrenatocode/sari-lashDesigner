import { TECHNIQUES } from '../data/techniques'

export type YesNo = 'sim' | 'nao' | ''

export type AnamnesisForm = {
  fullName: string
  age: string
  phone: string
  technique: string
  preferredSchedule: string
  hasAllergy: YesNo
  allergyDetails: string
  eyeSensitivity: YesNo
  eyeSensitivityDetails: string
  allergicReaction: YesNo
  allergicReactionDetails: string
  eyeCondition: YesNo
  eyeConditionDetails: string
  hadLashExtension: YesNo
  usesEyeProduct: YesNo
  eyeProductDetails: string
  consentTruth: boolean
  consentData: boolean
}

export const EMPTY_FORM: AnamnesisForm = {
  fullName: '',
  age: '',
  phone: '',
  technique: '',
  preferredSchedule: '',
  hasAllergy: '',
  allergyDetails: '',
  eyeSensitivity: '',
  eyeSensitivityDetails: '',
  allergicReaction: '',
  allergicReactionDetails: '',
  eyeCondition: '',
  eyeConditionDetails: '',
  hadLashExtension: '',
  usesEyeProduct: '',
  eyeProductDetails: '',
  consentTruth: false,
  consentData: false,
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
  e.hasAllergy = required(f.hasAllergy)
  e.eyeSensitivity = required(f.eyeSensitivity)
  e.allergicReaction = required(f.allergicReaction)
  e.eyeCondition = required(f.eyeCondition)
  e.hadLashExtension = required(f.hadLashExtension)
  e.usesEyeProduct = required(f.usesEyeProduct)

  e.allergyDetails = detail(f.allergyDetails, f.hasAllergy === 'sim', 'Conte quais alergias você tem.')
  e.eyeSensitivityDetails = detail(f.eyeSensitivityDetails, false, '')
  e.allergicReactionDetails = detail(f.allergicReactionDetails, false, '')
  e.eyeConditionDetails = detail(f.eyeConditionDetails, false, '')
  e.eyeProductDetails = detail(f.eyeProductDetails, f.usesEyeProduct === 'sim', 'Conte qual produto ou medicamento você usa.')

  // remove chaves vazias
  ;(Object.keys(e) as (keyof AnamnesisForm)[]).forEach((k) => {
    if (!e[k]) delete e[k]
  })
  return e
}

export function validateStep3(f: AnamnesisForm): Errors {
  const e: Errors = {}
  if (!f.consentTruth) e.consentTruth = 'Confirme que as informações são verdadeiras.'
  if (!f.consentData) e.consentData = 'Para continuar, autorize o tratamento dos dados.'
  return e
}

export const STEP_VALIDATORS = [validateStep1, validateStep2, validateStep3]

export function validateAll(f: AnamnesisForm): Errors {
  return { ...validateStep1(f), ...validateStep2(f), ...validateStep3(f) }
}

import { techniqueLabel } from '../data/techniques'
import { maskCpf, maskPhone, normalizePhone, type AnamnesisForm, type YesNo } from './validation'

const clean = (v: string) => v.trim().replace(/\s+/g, ' ')

const yn = (v: YesNo, details = '') => {
  if (v !== 'sim') return 'Não'
  const d = clean(details)
  return d ? `Sim — ${d}` : 'Sim'
}

/**
 * Monta o texto da ficha para ser enviado pela própria cliente no WhatsApp da Sari.
 * Nada é gravado em servidor: o conteúdo só existe na memória da página e na conversa.
 */
export function buildAnamnesisMessage(f: AnamnesisForm): string {
  const tech = f.technique && f.technique !== 'indefinida' ? techniqueLabel(f.technique) : 'Ainda não sei'
  const lines = [
    'Olá, Sari! Segue a minha ficha de anamnese:',
    '',
    '*Dados*',
    `Nome: ${clean(f.fullName)}`,
    `Idade: ${f.age.trim()}`,
    `Telefone/WhatsApp: ${maskPhone(normalizePhone(f.phone))}`,
  ]
  if (f.email.trim()) lines.push(`E-mail: ${f.email.trim()}`)
  if (f.address.trim()) lines.push(`Endereço: ${clean(f.address)}`)
  if (f.rg.trim()) lines.push(`RG: ${f.rg.trim()}`)
  if (f.cpf.trim()) lines.push(`CPF: ${maskCpf(f.cpf)}`)
  if (f.howFound.trim()) lines.push(`Como conheceu a Sari: ${clean(f.howFound)}`)
  lines.push(`Técnica de interesse: ${tech}`)
  if (f.preferredSchedule.trim()) lines.push(`Preferência de dia e horário: ${clean(f.preferredSchedule)}`)

  lines.push(
    '',
    '*Avaliação*',
    `Está em tratamento médico: ${yn(f.medicalTreatment, f.medicalTreatmentDetails)}`,
    `Fez procedimento recente nos olhos: ${yn(f.recentEyeProcedure, f.recentEyeProcedureDetails)}`,
    `Alergia (esmaltes, cosméticos, cianoacrilato ou outra): ${yn(f.hasAllergy, f.allergyDetails)}`,
    `Glaucoma, blefarite ou outro problema ocular: ${yn(f.eyeCondition, f.eyeConditionDetails)}`,
    `Sensibilidade na região dos olhos: ${yn(f.eyeSensitivity, f.eyeSensitivityDetails)}`,
    `Reação alérgica em procedimento estético: ${yn(f.allergicReaction, f.allergicReactionDetails)}`,
    `Algum tipo de câncer: ${yn(f.cancer)}`,
    `Problema de tireoide: ${yn(f.thyroid)}`,
    `Problema circulatório: ${yn(f.circulatory)}`,
    `Gestante: ${yn(f.pregnant)}`,
    `Amamentando: ${yn(f.breastfeeding)}`,
  )
  if (f.otherProblem.trim()) lines.push(`Outro problema a informar: ${clean(f.otherProblem)}`)

  const side = f.sleepSide === 'ambos' ? 'ambos os lados' : f.sleepSide
  lines.push(
    '',
    '*Rotina*',
    `Já fez extensão de cílios: ${yn(f.hadLashExtension)}`,
    `Usa produto/medicamento na região dos olhos: ${yn(f.usesEyeProduct, f.eyeProductDetails)}`,
    `Está de rímel: ${yn(f.wearsMascara)}`,
    `Usa lente de contato: ${yn(f.contactLenses)}`,
    `Costuma dormir de lado: ${f.sleepsOnSide === 'sim' ? `Sim — ${side}` : 'Não'}`,
    '',
    '*Confirmações*',
    '- Declaro que as informações são verdadeiras, não cabendo à profissional responsabilidade por informações omitidas.',
    '- Comprometo-me a seguir os cuidados necessários após o procedimento.',
    '- Autorizo o uso dos meus dados para o meu atendimento, conforme a política de privacidade.',
    f.consentPhoto
      ? '- Autorizo o registro fotográfico (antes e depois) para documentação e divulgação em redes sociais e material publicitário, sem custo.'
      : '- Não autorizo a divulgação de fotos do meu atendimento.',
  )
  return lines.join('\n')
}

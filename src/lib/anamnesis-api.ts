import { techniqueLabel } from '../data/techniques'
import { maskPhone, normalizePhone, type AnamnesisForm, type YesNo } from './validation'

const yn = (v: YesNo, details: string) => {
  if (v !== 'sim') return 'Não'
  const d = details.trim().replace(/\s+/g, ' ')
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
    `*Nome:* ${f.fullName.trim().replace(/\s+/g, ' ')}`,
    `*Idade:* ${f.age.trim()}`,
    `*Telefone:* ${maskPhone(normalizePhone(f.phone))}`,
    `*Técnica de interesse:* ${tech}`,
  ]
  if (f.preferredSchedule.trim()) lines.push(`*Preferência de dia e horário:* ${f.preferredSchedule.trim()}`)
  lines.push(
    '',
    '*Histórico*',
    `Alergia: ${yn(f.hasAllergy, f.allergyDetails)}`,
    `Sensibilidade nos olhos: ${yn(f.eyeSensitivity, f.eyeSensitivityDetails)}`,
    `Reação alérgica em procedimento estético: ${yn(f.allergicReaction, f.allergicReactionDetails)}`,
    `Condição ocular: ${yn(f.eyeCondition, f.eyeConditionDetails)}`,
    `Já fez extensão de cílios: ${f.hadLashExtension === 'sim' ? 'Sim' : 'Não'}`,
    `Usa produto/medicamento na região dos olhos: ${yn(f.usesEyeProduct, f.eyeProductDetails)}`,
    '',
    'Confirmo que as informações são verdadeiras e autorizo o uso dos meus dados para o meu atendimento, conforme a política de privacidade.',
  )
  return lines.join('\n')
}

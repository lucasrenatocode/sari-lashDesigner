/**
 * Dados de contato — todos extraídos dos materiais enviados pela cliente
 * (print do perfil do WhatsApp e do Instagram). Confirme com a Sari antes de publicar.
 */
export const WHATSAPP_NUMBER = '5516920016125' // +55 16 92001-6125
export const WHATSAPP_DISPLAY = '(16) 92001-6125'
export const INSTAGRAM_HANDLE = 'sarii.duartee'
export const PROFESSIONAL_NAME = 'Sari Duarte'

/** Versão do texto de consentimento exibido na ficha — gravada junto com cada envio. */
export const CONSENT_VERSION = 'v1-2026-12'

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

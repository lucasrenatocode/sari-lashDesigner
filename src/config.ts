/**
 * Dados de contato — todos extraídos dos materiais enviados pela cliente
 * (print do perfil do WhatsApp e do Instagram). Confirme com a Sari antes de publicar.
 */
export const WHATSAPP_NUMBER = '5516920016125' // +55 16 92001-6125
export const WHATSAPP_DISPLAY = '(16) 92001-6125'
export const INSTAGRAM_HANDLE = 'sarieleduartebeauty'
export const ADDRESS_LINE = 'Fioravante Taglialatela, 17 — Jardim Mariana'
export const CITY_LINE = 'Ibaté – SP · CEP 14817-044'
export const MAPS_LINK =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent('Fioravante Taglialatela, 17, Jardim Mariana, Ibaté - SP, 14817-044')
export const PROFESSIONAL_NAME = 'Sari Duarte'

/** Versão do texto de consentimento exibido na ficha — gravada junto com cada envio. */
export const CONSENT_VERSION = 'v1-2026-12'

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

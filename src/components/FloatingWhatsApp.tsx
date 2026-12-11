import { whatsappLink } from '../config'
import { WhatsAppIcon } from './art/Ornaments'

/** Atalho para tirar dúvidas. O agendamento continua passando pela ficha de anamnese. */
export function FloatingWhatsApp() {
  return (
    <a
      className="wa-float"
      href={whatsappLink('Olá, Sari! Tenho uma dúvida.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Tirar dúvidas pelo WhatsApp"
    >
      <WhatsAppIcon />
    </a>
  )
}

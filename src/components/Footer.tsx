import { Link } from 'react-router-dom'
import { INSTAGRAM_HANDLE, WHATSAPP_DISPLAY, whatsappLink } from '../config'
import { InstagramIcon, WhatsAppIcon, ClockIcon, BowIcon } from './art/Ornaments'
import '../styles/footer.css'

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <img className="footer__logo-img" src="/images/logo-sari-duarte-lash.png" alt="Sari Duarte Lash — estúdio de extensão de cílios" width="1000" height="667" loading="lazy" />
          <p>Extensão de cílios com durabilidade, conforto e elegância.</p>
          <div className="footer__social">
            <a href={whatsappLink('Olá, Sari!')} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <WhatsAppIcon />
            </a>
            <a
              href={`https://instagram.com/${INSTAGRAM_HANDLE}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram @${INSTAGRAM_HANDLE}`}
            >
              <InstagramIcon />
            </a>
          </div>
        </div>

        <div>
          <h4>Contato</h4>
          <ul>
            <li>
              <WhatsAppIcon />
              <a href={whatsappLink('Olá, Sari!')} target="_blank" rel="noopener noreferrer">
                {WHATSAPP_DISPLAY}
              </a>
            </li>
            <li>
              <InstagramIcon />
              <a href={`https://instagram.com/${INSTAGRAM_HANDLE}`} target="_blank" rel="noopener noreferrer">
                @{INSTAGRAM_HANDLE}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4>Horário de atendimento</h4>
          <ul>
            <li>
              <ClockIcon />
              <span>
                Atendimento: <b>somente com marcação de horário</b>
              </span>
            </li>
            <li>
              <BowIcon className="footer__bow" tone="rose" uid="ft" />
              <span>Horários personalizados mediante consulta de disponibilidade.</span>
            </li>
          </ul>
        </div>

        <div>
          <h4>Navegação</h4>
          <ul className="footer__nav">
            <li>
              <a href="/#tecnicas">Técnicas</a>
            </li>
            <li>
              <a href="/#manutencao">Manutenção</a>
            </li>
            <li>
              <a href="/#faq">FAQ</a>
            </li>
            <li>
              <a href="/#ficha">Agendar horário</a>
            </li>
            <li>
              <Link to="/privacidade">Política de privacidade</Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container">
          <span>© {new Date().getFullYear()} Sari Duarte Lash. Todos os direitos reservados.</span>
          <Link to="/privacidade" className="footer__admin">
            Política de privacidade
          </Link>
        </div>
      </div>
    </footer>
  )
}

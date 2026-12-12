import { Link } from 'react-router-dom'
import { ADDRESS_LINE, CITY_LINE, INSTAGRAM_HANDLE, MAPS_LINK, WHATSAPP_DISPLAY, whatsappLink } from '../config'
import { BowScatter, CrownIcon } from './art/Studio'
import { InstagramIcon, WhatsAppIcon, ClockIcon, BowIcon, PinIcon } from './art/Ornaments'
import '../styles/footer.css'

export function Footer() {
  return (
    <footer className="footer">
      <CrownIcon className="footer__crown" />
      <BowScatter
        prefix="ftb"
        dark
        items={[
          { l: '2%', t: '10%', w: 40, rot: -18 },
          { r: '3%', t: '8%', w: 48, rot: 16 },
          { r: '34%', b: '16%', w: 34, rot: -10, tone: 'rose' },
        ]}
      />
      <div className="container footer__grid">
        <div className="footer__brand">
          <img className="footer__logo-img" src="/images/logo-sari-duarte-lash.webp" alt="Sari Duarte Lash — estúdio de extensão de cílios" width="700" height="467" loading="lazy" />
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
            <li>
              <PinIcon />
              <a href={MAPS_LINK} target="_blank" rel="noopener noreferrer">
                {ADDRESS_LINE}
                <br />
                {CITY_LINE}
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

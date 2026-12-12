import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { WHATSAPP_DISPLAY, CONSENT_VERSION } from '../config'
import '../styles/pages.css'

export default function Privacy() {
  useEffect(() => {
    document.title = 'Política de privacidade · Sari Duarte Lash'
    window.scrollTo(0, 0)
  }, [])
  return (
    <main className="doc">
      <div className="container doc__inner">
        <Link to="/" className="doc__back">← Voltar ao site</Link>
        <h1>Política de privacidade</h1>
        <p className="doc__meta">Versão {CONSENT_VERSION}</p>
        <p className="doc__draft">
          Texto-base elaborado conforme a Lei Geral de Proteção de Dados (Lei nº 13.709/2018). Recomenda-se a revisão por
          profissional jurídico antes da publicação definitiva.
        </p>

        <h2>1. Quem é responsável pelos dados</h2>
        <p>
          A controladora dos dados é Sari Duarte, profissional de extensão de cílios. Contato para assuntos de privacidade:
          WhatsApp {WHATSAPP_DISPLAY}.
        </p>

        <h2>2. Quais dados coletamos</h2>
        <p>Na ficha de anamnese, coletamos:</p>
        <ul>
          <li>nome completo, idade e telefone/WhatsApp, além de e-mail, endereço, RG e CPF, que são opcionais;</li>
          <li>a técnica de interesse e a preferência de dia e horário;</li>
          <li>
            informações de saúde, que são <b>dados pessoais sensíveis</b>: tratamento médico, procedimentos recentes nos olhos,
            alergias, condições oculares, sensibilidade, reações alérgicas anteriores, câncer, tireoide, problemas circulatórios,
            gestação e amamentação, além de histórico de extensão de cílios, uso de produtos ou medicamentos, rímel, lentes de
            contato e lado em que costuma dormir;
          </li>
          <li>o seu aceite, incluindo a autorização opcional de uso de fotos, que consta no texto da própria mensagem enviada.</li>
        </ul>

        <h2>3. Para que usamos</h2>
        <p>
          Exclusivamente para o atendimento e a segurança do procedimento. As respostas <b>não</b> são usadas para emitir
          diagnósticos, nem para liberar ou negar procedimentos automaticamente: a avaliação é sempre feita pela profissional.
        </p>

        <h2>4. Base legal</h2>
        <p>
          Consentimento específico e destacado da titular (art. 11, I, da LGPD), dado ao marcar a autorização na ficha, e tutela da
          saúde em procedimento realizado por profissional (art. 11, II, f).
        </p>

        <h2>5. Quem tem acesso</h2>
        <p>
          A ficha não é gravada pelo site. Ao concluir, o seu WhatsApp abre com as respostas escritas e é você quem envia a
          mensagem para a Sari. Elas ficam na conversa entre você e a profissional, e o WhatsApp atua como operador desse
          envio, conforme os termos dele.
        </p>

        <h2>6. Onde e por quanto tempo ficam guardados</h2>
        <p>
          Os dados ficam na conversa de WhatsApp da profissional, que mantém o aparelho protegido. São mantidos pelo tempo
          necessário ao atendimento e podem ser excluídos a qualquer momento mediante solicitação.
        </p>

        <h2>7. Seus direitos</h2>
        <p>
          Você pode solicitar a confirmação de que tratamos seus dados, acesso, correção, anonimização, eliminação, portabilidade,
          informação sobre compartilhamento e a revogação do consentimento, nos termos do art. 18 da LGPD. Basta pedir pelo WhatsApp.
        </p>

        <h2>8. Cookies e serviços de terceiros</h2>
        <p>
          O site não utiliza cookies de publicidade. As fontes são hospedadas no próprio site, sem envio do seu endereço IP a
          serviços de fontes externos.
        </p>
      </div>
    </main>
  )
}

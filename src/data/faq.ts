import { TECHNIQUES, formatBRL } from './techniques'

/**
 * Perguntas e respostas — SOMENTE com informações que constam na tabela de valores
 * ou que descrevem o funcionamento deste site. Para incluir novas regras (sinal,
 * acompanhante, tempo de aplicação etc.) é só acrescentar itens aqui, depois de
 * confirmar o texto com a Sari.
 */
export type FaqItem = { q: string; a: string }

export const FAQ: FaqItem[] = [
  {
    q: 'Quais técnicas a Sari oferece?',
    a: TECHNIQUES.map((t) => `${t.name} ${t.accent}: ${t.description}`).join(' '),
  },
  {
    q: 'Quanto custa a aplicação?',
    a: TECHNIQUES.map((t) => `${t.name} ${t.accent}, ${formatBRL(t.application)}`).join('; ') + '.',
  },
  {
    q: 'Com que frequência preciso fazer manutenção?',
    a: 'Brown Diamond, Black Diamond e Volume Velvet têm manutenção em até 21 dias, no valor de R$ 75,00. A manutenção da técnica Brazilian Glow custa R$ 50,00.',
  },
  {
    q: 'Por que preciso preencher a ficha de anamnese?',
    a: 'A ficha reúne informações sobre alergias, sensibilidade e histórico na região dos olhos, para que a Sari conheça você antes do atendimento. Ela é uma etapa obrigatória antes de agendar e não substitui a avaliação da profissional.',
  },
  {
    q: 'Onde fica o estúdio?',
    a: 'Em Ibaté – SP: Fioravante Taglialatela, 17, Jardim Mariana, CEP 14817-044.',
  },
  {
    q: 'Como agendo meu horário?',
    a: 'Preencha a ficha de anamnese no final da página. Ao concluir, o WhatsApp da Sari abre com as suas respostas prontas: é só enviar e combinar o horário. O atendimento é somente com horário marcado.',
  },
  {
    q: 'Existem horários personalizados?',
    a: 'Horários personalizados mediante consulta de disponibilidade. Chame a Sari no WhatsApp para combinar.',
  },
  {
    q: 'Quem vê as informações da minha ficha?',
    a: 'Somente a Sari: a ficha chega só na conversa de WhatsApp dela, enviada por você. Os dados são usados apenas para o atendimento e a segurança do procedimento, conforme a política de privacidade.',
  },
]

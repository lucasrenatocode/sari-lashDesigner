/**
 * Orientações da seção "Manutenção". Apenas o que consta na tabela de valores.
 * Para acrescentar cuidados do dia a dia, inclua novos passos aqui depois de
 * confirmar o texto com a Sari.
 */
export type CareStep = { n: string; title: string; text: string }

export const CARE_STEPS: CareStep[] = [
  {
    n: '01',
    title: 'Antes de aplicar',
    text: 'Escolha a técnica e preencha a ficha de anamnese. É assim que a Sari conhece você antes do atendimento.',
  },
  {
    n: '02',
    title: 'Em até 21 dias',
    text: 'Brown Diamond, Black Diamond e Volume Velvet contam com manutenção em até 21 dias, no valor de R$ 75,00.',
  },
  {
    n: '03',
    title: 'Brazilian Glow',
    text: 'Esta técnica de efeito natural e elegante tem manutenção no valor de R$ 50,00.',
  },
]

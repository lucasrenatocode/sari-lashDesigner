/**
 * Técnicas, descrições e valores — transcritos da "Tabela de Valores" enviada pela cliente.
 * Não alterar sem confirmar com a Sari.
 */
export type Technique = {
  id: 'brazilian-glow' | 'brown-diamond' | 'black-diamond' | 'volume-velvet'
  name: string
  /** Segunda palavra do nome, exibida em itálico. */
  accent: string
  description: string
  /** Valor da aplicação, em reais. */
  application: number
  /** Valor da manutenção, em reais. `null` = não possui manutenção. */
  maintenance: number | null
  maintenanceWindow?: string
  image: string
  imageAlt: string
  imagePosition?: string
}

export const TECHNIQUES: Technique[] = [
  {
    id: 'brazilian-glow',
    name: 'Brazilian',
    accent: 'Glow',
    description: 'Volume brasileiro de efeito natural e elegante.',
    application: 75,
    maintenance: null,
    image: '/images/brazilian-glow.jpg',
    imageAlt: 'Olhos com a técnica Brazilian Glow, efeito natural',
    imagePosition: '50% 38%',
  },
  {
    id: 'brown-diamond',
    name: 'Brown',
    accent: 'Diamond',
    description: 'Preenchimento suave e sofisticado, com fios marrons.',
    application: 100,
    maintenance: 75,
    maintenanceWindow: 'até 15 dias',
    image: '/images/brown-diamond.jpg',
    imageAlt: 'Olhos com a técnica Brown Diamond, fios marrons',
    imagePosition: '50% 45%',
  },
  {
    id: 'black-diamond',
    name: 'Black',
    accent: 'Diamond',
    description: 'Preenchimento mais marcado e intenso, com fios pretos.',
    application: 100,
    maintenance: 75,
    maintenanceWindow: 'até 15 dias',
    image: '/images/black-diamond.jpg',
    imageAlt: 'Olhos com a técnica Black Diamond, fios pretos',
    imagePosition: '50% 40%',
  },
  {
    id: 'volume-velvet',
    name: 'Volume',
    accent: 'Velvet',
    description: 'Volume uniforme e elegante, com preenchimento na medida certa.',
    application: 100,
    maintenance: 75,
    maintenanceWindow: 'até 15 dias',
    image: '/images/volume-velvet.jpg',
    imageAlt: 'Olhos com a técnica Volume Velvet, volume uniforme',
    imagePosition: '50% 45%',
  },
]

export const formatBRL = (value: number) =>
  value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 2 })

export const techniqueLabel = (id: string) => {
  const t = TECHNIQUES.find((x) => x.id === id)
  return t ? `${t.name} ${t.accent}` : 'Ainda não sei'
}

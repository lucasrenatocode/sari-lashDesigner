import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import type { Technique } from '../data/techniques'

type Ctx = {
  /** Técnica escolhida no catálogo – pré-seleciona o campo da ficha. */
  selected: Technique['id'] | ''
  setSelected: (id: Technique['id'] | '') => void
}

const TechniqueContext = createContext<Ctx | null>(null)

export function TechniqueProvider({ children }: { children: ReactNode }) {
  const [selected, setSelected] = useState<Ctx['selected']>('')
  const value = useMemo(() => ({ selected, setSelected }), [selected])
  return <TechniqueContext.Provider value={value}>{children}</TechniqueContext.Provider>
}

export function useTechnique() {
  const ctx = useContext(TechniqueContext)
  if (!ctx) throw new Error('useTechnique precisa estar dentro de TechniqueProvider')
  return ctx
}

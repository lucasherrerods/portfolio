import { useState } from 'react'
import { salvarTema, type Tema } from './tema'

export function useTema() {
  const [tema, setTema] = useState<Tema>(
    () => (document.documentElement.dataset.tema as Tema | undefined) ?? 'claro',
  )
  function alternar() {
    const proximo = tema === 'escuro' ? 'claro' : 'escuro'
    salvarTema(proximo)
    setTema(proximo)
  }
  return { tema, alternar }
}

import { useAnimate, useReducedMotion } from 'motion/react'
import { useEffect, type ReactNode } from 'react'
import { i18n } from './i18n'

// Ao trocar de idioma, o conteúdo reaparece subindo de leve com o novo texto.
// Sem filter: um filtro no ancestral mudaria o position: fixed/sticky dos filhos.
// Anima sem remontar nada, para não perder estado (aba aberta, animações já vistas).
export function TrocaDeIdioma({ children }: { children: ReactNode }) {
  const [escopo, animar] = useAnimate<HTMLDivElement>()
  const reduzir = useReducedMotion()

  useEffect(() => {
    if (reduzir) return
    const aoTrocar = () => {
      void animar(escopo.current, { opacity: [0, 1], y: [8, 0] }, { duration: 0.4, ease: 'easeOut' })
    }
    i18n.on('languageChanged', aoTrocar)
    return () => i18n.off('languageChanged', aoTrocar)
  }, [animar, escopo, reduzir])

  return <div ref={escopo}>{children}</div>
}

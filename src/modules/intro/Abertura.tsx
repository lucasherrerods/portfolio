import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useCallback, useState } from 'react'
import { MateDeAbertura } from '../chess'

// Abertura: o fim da Partida do Século. O tabuleiro se desfaz no mate e o fundo some, mostrando o site.
export function Abertura() {
  const reduzir = useReducedMotion()
  const [visivel, setVisivel] = useState(!reduzir)
  const fechar = useCallback(() => setVisivel(false), [])

  return (
    <AnimatePresence>
      {visivel && (
        <motion.div
          className="fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-fundo"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          <MateDeAbertura aoTerminar={fechar} />
          <button
            onClick={fechar}
            className="absolute bottom-6 right-6 px-2 py-1 text-sm text-texto-suave underline-offset-4 hover:text-texto hover:underline"
          >
            Pular
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

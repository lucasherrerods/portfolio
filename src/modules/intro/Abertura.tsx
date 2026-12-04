import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'
import { perfil } from '../../shared'

// Tela de abertura com o monograma. Some sozinha, pelo botão ou com movimento reduzido.
export function Abertura() {
  const reduzir = useReducedMotion()
  const [visivel, setVisivel] = useState(!reduzir)

  useEffect(() => {
    if (!visivel) return
    const tempo = setTimeout(() => setVisivel(false), 1800)
    return () => clearTimeout(tempo)
  }, [visivel])

  return (
    <AnimatePresence>
      {visivel && (
        <motion.div
          className="fixed inset-0 z-[100] grid place-items-center bg-faixa text-faixa-texto"
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.6, ease: [0.7, 0, 0.3, 1] }}
        >
          <motion.p
            aria-label={perfil.nome}
            className="font-display text-8xl font-bold tracking-tight"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <span className="text-faixa-suave">&lt;</span>
            {perfil.iniciais}
            <span className="text-faixa-suave">/&gt;</span>
          </motion.p>
          <button
            onClick={() => setVisivel(false)}
            className="absolute bottom-6 right-6 rounded-full bg-faixa-suave px-4 py-2 text-sm font-medium text-faixa-escura"
          >
            Pular
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

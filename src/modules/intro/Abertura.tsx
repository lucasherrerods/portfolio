import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'

// Sequência da abertura: cada emoji entra com mola, e o foguete sai voando junto com a cortina.
const quadros = [
  { emoji: '💻', texto: 'abrindo o editor…' },
  { emoji: '☕', texto: 'pegando um café…' },
  { emoji: '⚡', texto: 'compilando…' },
  { emoji: '🚀', texto: 'deploy!' },
]
const DURACAO_QUADRO = 800

export function Abertura() {
  const reduzir = useReducedMotion()
  const [visivel, setVisivel] = useState(!reduzir)
  const [quadro, setQuadro] = useState(0)
  const ultimo = quadro === quadros.length - 1

  useEffect(() => {
    if (!visivel) return
    const tempo = setTimeout(
      () => (ultimo ? setVisivel(false) : setQuadro((q) => q + 1)),
      ultimo ? 900 : DURACAO_QUADRO,
    )
    return () => clearTimeout(tempo)
  }, [visivel, quadro, ultimo])

  const atual = quadros[quadro]

  return (
    <AnimatePresence>
      {visivel && (
        <motion.div
          className="fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-faixa text-faixa-texto"
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.7, ease: [0.7, 0, 0.3, 1] }}
        >
          <div className="flex flex-col items-center gap-8">
            <div className="relative grid size-40 place-items-center">
              <motion.div
                aria-hidden
                className="absolute inset-0 rounded-full bg-faixa-superficie"
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ duration: DURACAO_QUADRO / 1000, repeat: Infinity }}
              />
              <AnimatePresence>
                <motion.span
                  key={atual.emoji}
                  role="img"
                  aria-label={atual.texto}
                  className="absolute font-emoji text-8xl leading-none"
                  initial={{ scale: 0, rotate: -30, y: 20 }}
                  animate={
                    ultimo
                      ? { scale: 1, rotate: 0, y: [20, 0, 0, -600], x: [0, 0, 0, 200] }
                      : { scale: 1, rotate: 0, y: 0 }
                  }
                  exit={{ scale: 0, rotate: 30, opacity: 0, transition: { duration: 0.15 } }}
                  transition={
                    ultimo
                      ? { duration: 1, times: [0, 0.3, 0.55, 1], ease: 'easeIn' }
                      : { type: 'spring', stiffness: 400, damping: 15 }
                  }
                >
                  {atual.emoji}
                </motion.span>
              </AnimatePresence>
            </div>
            <div className="flex flex-col items-center gap-3">
              <p className="font-mono text-sm text-faixa-apagado">{atual.texto}</p>
              <div className="h-1 w-48 overflow-hidden rounded-full bg-faixa-superficie">
                <motion.div
                  className="h-full rounded-full bg-faixa-suave"
                  animate={{ width: `${((quadro + 1) / quadros.length) * 100}%` }}
                  transition={{ duration: 0.4 }}
                />
              </div>
            </div>
          </div>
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

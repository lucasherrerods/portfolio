import { useTranslation } from 'react-i18next'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useCallback, useState } from 'react'
import { MateDeAbertura } from '../chess'

// Abertura: o fim da Partida do Século. O tabuleiro se desfaz no mate e o fundo some, mostrando o site.
export function Abertura() {
  const { t } = useTranslation()
  const reduzir = useReducedMotion()
  const [visivel, setVisivel] = useState(!reduzir)
  const fechar = useCallback(() => setVisivel(false), [])

  return (
    <AnimatePresence>
      {visivel && (
        <motion.div
          className="fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-abertura"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <MateDeAbertura aoTerminar={fechar} />
          <button
            onClick={fechar}
            className="absolute bottom-6 right-6 px-2 py-1 text-sm text-abertura-texto underline-offset-4 hover:text-abertura-destaque hover:underline"
          >
            {t('abertura.pular')}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

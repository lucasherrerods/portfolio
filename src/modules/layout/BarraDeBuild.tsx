import { useTranslation } from 'react-i18next'
import { Check, LoaderCircle } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { etapaAtual } from './etapaAtual'
import { etapas } from './links'

// Barra que "compila" o site conforme a pessoa rola. Cada seção vista vira um passo do build.
export function BarraDeBuild() {
  const { t } = useTranslation()
  const [vistas, setVistas] = useState<Set<string>>(new Set())

  useEffect(() => {
    const observador = new IntersectionObserver(
      (entradas) => {
        const novas = entradas.filter((e) => e.isIntersecting).map((e) => e.target.id)
        if (novas.length) setVistas((atual) => new Set([...atual, ...novas]))
      },
      { rootMargin: '0px 0px -40% 0px' },
    )
    etapas.forEach((e) => {
      const el = document.getElementById(e.id)
      if (el) observador.observe(el)
    })
    return () => observador.disconnect()
  }, [])

  const { indice, etapa, concluido } = etapaAtual(etapas, vistas)
  const progresso = (indice + 1) / etapas.length

  return (
    <AnimatePresence>
      {etapa && (
        <motion.div
          role="status"
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          className="fixed bottom-6 left-1/2 z-40 flex max-w-[calc(100vw-2rem)] -translate-x-1/2 items-center gap-4 overflow-hidden rounded-full border border-borda bg-superficie py-2 pl-4 pr-6 font-mono text-sm"
        >
          {concluido ? (
            <Check className="size-4 text-disponivel" aria-hidden />
          ) : (
            <LoaderCircle className="size-4 animate-spin text-primaria motion-reduce:animate-none" aria-hidden />
          )}
          <span className="min-w-0 truncate">
            {concluido ? t('build.concluido') : t('build.compilando', { etapa: t(etapa.nome) })}
          </span>
          <span className="text-texto-suave">{indice + 1}/{etapas.length}</span>
          <span aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-primaria transition-transform duration-500" style={{ transform: `scaleX(${progresso})` }} />
        </motion.div>
      )}
    </AnimatePresence>
  )
}

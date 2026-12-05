import { useTranslation } from 'react-i18next'
import { motion, useInView, useReducedMotion } from 'motion/react'
import { useRef, useState, type ReactNode } from 'react'
import { cursorDe } from './cursores'

type Props = {
  children: ReactNode
  indice?: number
  atraso?: number
  className?: string
}

const DURACAO = 1.5

// Um cursor com nome entra, arrasta a seleção do tamanho do bloco e só então o conteúdo aparece.
export function Selecionar({ children, indice = 0, atraso = 0, className = '' }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const visto = useInView(ref, { once: true, margin: '-80px' })
  const reduzir = useReducedMotion()
  const [tamanho, setTamanho] = useState<string | null>(null)
  const { t } = useTranslation()
  const cursor = cursorDe(indice)
  const nomes = t('cursores', { returnObjects: true }) as string[]

  if (visto && tamanho === null && ref.current) {
    setTamanho(`${Math.round(ref.current.offsetWidth)} × ${Math.round(ref.current.offsetHeight)}`)
  }

  if (reduzir) return <div className={className}>{children}</div>

  const tempo = { duration: DURACAO, delay: atraso, ease: 'easeInOut' as const }

  return (
    <div ref={ref} className={`relative ${className}`}>
      <motion.div
        className="h-full"
        initial={{ opacity: 0, scale: 0.98 }}
        animate={visto ? { opacity: 1, scale: 1 } : undefined}
        transition={{ duration: 0.4, delay: atraso + DURACAO * 0.6 }}
      >
        {children}
      </motion.div>

      {visto && (
        <div aria-hidden className="pointer-events-none absolute inset-0 z-20">
          <motion.div
            className="absolute left-0 top-0 border-2"
            style={{ borderColor: cursor.cor, backgroundColor: `color-mix(in oklab, ${cursor.cor} 8%, transparent)` }}
            initial={{ width: '0%', height: '0%', opacity: 1 }}
            animate={{ width: ['0%', '100%', '100%'], height: ['0%', '100%', '100%'], opacity: [1, 1, 0] }}
            transition={{ ...tempo, times: [0, 0.5, 1] }}
          >
            {(['-left-1 -top-1', '-right-1 -top-1', '-left-1 -bottom-1', '-right-1 -bottom-1'] as const).map((pos) => (
              <span key={pos} className={`absolute size-2 border bg-fundo ${pos}`} style={{ borderColor: cursor.cor }} />
            ))}
            <motion.span
              className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded px-2 font-mono text-xs leading-6"
              style={{ backgroundColor: cursor.cor, color: 'var(--color-fundo)' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0, 1, 1] }}
              transition={{ ...tempo, times: [0, 0.4, 0.5, 1] }}
            >
              {tamanho}
            </motion.span>
          </motion.div>

          <motion.div
            className="absolute flex items-start"
            initial={{ left: '-10%', top: '-20%', opacity: 0 }}
            animate={{
              left: ['-10%', '0%', '100%', '100%', '110%'],
              top: ['-20%', '0%', '100%', '100%', '115%'],
              opacity: [0, 1, 1, 1, 0],
            }}
            transition={{ ...tempo, duration: DURACAO * 1.2, times: [0, 0.15, 0.5, 0.8, 1] }}
          >
            <svg viewBox="0 0 16 16" className="size-5 drop-shadow-sm" style={{ color: cursor.cor }}>
              <path d="M1 1l5.5 13 2-5.5L14 6.5z" fill="currentColor" stroke="var(--color-fundo)" strokeWidth="1" strokeLinejoin="round" />
            </svg>
            <span
              className="mt-4 rounded-full px-2 py-0.5 text-xs font-semibold"
              style={{ backgroundColor: cursor.cor, color: 'var(--color-fundo)' }}
            >
              {nomes[indice % nomes.length] ?? cursor.nome}
            </span>
          </motion.div>
        </div>
      )}
    </div>
  )
}

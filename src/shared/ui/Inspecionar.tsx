import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'

// Ao entrar na tela, o bloco aparece com o contorno do inspetor do navegador, que some em seguida.
export function Inspecionar({ children, rotulo }: { children: ReactNode; rotulo: string }) {
  const reduzir = useReducedMotion()
  return (
    <div className="relative">
      {!reduzir && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -inset-2 rounded-md border border-dashed border-primaria"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: [0, 1, 1, 0] }}
          viewport={{ once: true, margin: '-64px' }}
          transition={{ duration: 1.6, times: [0, 0.1, 0.7, 1] }}
        >
          <span className="absolute -top-3 left-2 rounded bg-primaria px-2 font-mono text-xs leading-6 text-primaria-texto">
            {rotulo}
          </span>
        </motion.div>
      )}
      {children}
    </div>
  )
}

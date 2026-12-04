import { motion } from 'motion/react'
import type { ReactNode } from 'react'

type Props = { children: ReactNode; atraso?: number; className?: string }

export function Revelar({ children, atraso = 0, className }: Props) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-64px' }}
      transition={{ duration: 0.5, delay: atraso, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

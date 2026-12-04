import type { ReactNode } from 'react'

type Props = { children: ReactNode; tom?: 'base' | 'faixa'; className?: string }

export function Pilula({ children, tom = 'base', className = '' }: Props) {
  const cor = tom === 'faixa' ? 'border-faixa-borda text-faixa-texto' : 'border-borda text-texto-suave'
  return (
    <span className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm ${cor} ${className}`}>
      {children}
    </span>
  )
}

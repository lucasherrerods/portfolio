import type { ReactNode } from 'react'

export function Etiqueta({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full bg-primaria-suave px-3 py-1 text-sm text-texto">
      {children}
    </span>
  )
}

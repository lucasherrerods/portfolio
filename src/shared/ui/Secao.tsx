import type { ReactNode } from 'react'
import { Revelar } from './Revelar'

type Props = {
  id: string
  rotulo: string
  titulo: string
  descricao?: string
  children: ReactNode
}

export function Secao({ id, rotulo, titulo, descricao, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="py-24">
      <Revelar>
        <header className="mb-12 max-w-[60ch]">
          <p className="text-sm font-medium uppercase tracking-wider text-primaria">{rotulo}</p>
          <h2 id={`${id}-titulo`} className="mt-2 font-display text-4xl font-semibold tracking-tight">
            {titulo}
          </h2>
          {descricao && <p className="mt-4 text-texto-suave">{descricao}</p>}
        </header>
      </Revelar>
      {children}
    </section>
  )
}

import type { ReactNode } from 'react'
import { Container } from './Container'
import { Inspecionar } from './Inspecionar'
import { Revelar } from './Revelar'
import { TituloDuplo } from './TituloDuplo'

type Props = {
  id: string
  titulo: [string, string]
  descricao?: string
  tom?: 'base' | 'faixa'
  acao?: ReactNode
  children: ReactNode
}

export function Secao({ id, titulo, descricao, tom = 'base', acao, children }: Props) {
  const faixa = tom === 'faixa'
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className={`py-24 ${faixa ? 'bg-faixa text-faixa-texto' : ''}`}
    >
      <Container>
        <Revelar>
          <header className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-[60ch]">
              <Inspecionar rotulo={`section#${id}`}>
                <TituloDuplo id={`${id}-titulo`} inicio={titulo[0]} destaque={titulo[1]} tom={tom} className="text-4xl sm:text-5xl" />
              </Inspecionar>
              {descricao && (
                <p className={`mt-4 ${faixa ? 'text-faixa-apagado' : 'text-texto-suave'}`}>{descricao}</p>
              )}
            </div>
            {acao}
          </header>
        </Revelar>
        {children}
      </Container>
    </section>
  )
}

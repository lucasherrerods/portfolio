import { ArrowUp } from 'lucide-react'
import { Container, perfil } from '../../shared'

export function Rodape() {
  return (
    <footer className="py-12 text-sm text-texto-suave">
      <Container className="flex flex-wrap items-center justify-between gap-4">
        <p>© {new Date().getFullYear()} {perfil.nome}. Feito com React, TypeScript e Tailwind.</p>
        <a href="#" className="inline-flex items-center gap-1 hover:text-texto">
          Voltar ao topo <ArrowUp className="size-4 opacity-70" aria-hidden />
        </a>
      </Container>
    </footer>
  )
}

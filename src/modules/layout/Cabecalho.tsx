import { Menu, Moon, Sun, X } from 'lucide-react'
import { useState } from 'react'
import { Container, perfil, useTema } from '../../shared'
import { links } from './links'

export function Cabecalho() {
  const { tema, alternar } = useTema()
  const [aberto, setAberto] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-faixa-escura/90 text-faixa-texto backdrop-blur">
      <a href="#projetos" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded-full focus:bg-faixa-texto focus:px-4 focus:py-2 focus:text-faixa-escura">
        Pular para os projetos
      </a>
      <Container className="flex h-16 items-center justify-between">
        <a href="#" className="flex items-center gap-2 font-display text-lg font-bold tracking-tight">
          <span className="grid size-8 place-items-center rounded-lg bg-faixa-suave text-sm text-faixa-escura">{perfil.iniciais}</span>
          {perfil.nomeCompleto}
        </a>
        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex items-center gap-8 text-sm font-medium">
            {links.map((l) => (
              <li key={l.href}><a href={l.href} className="text-faixa-apagado hover:text-faixa-texto">{l.nome}</a></li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <button onClick={alternar} aria-label={tema === 'escuro' ? 'Usar tema claro' : 'Usar tema escuro'} className="grid size-10 place-items-center rounded-full text-faixa-apagado hover:text-faixa-texto">
            {tema === 'escuro' ? <Sun className="size-5" /> : <Moon className="size-5" />}
          </button>
          <button onClick={() => setAberto(!aberto)} aria-expanded={aberto} aria-controls="menu-movel" aria-label="Menu" className="grid size-10 place-items-center rounded-full md:hidden">
            {aberto ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </Container>
      {aberto && (
        <nav id="menu-movel" aria-label="Principal" className="md:hidden">
          <Container>
            <ul className="flex flex-col gap-4 pb-6 pt-2">
              {links.map((l) => (
                <li key={l.href}><a href={l.href} onClick={() => setAberto(false)} className="text-lg">{l.nome}</a></li>
              ))}
            </ul>
          </Container>
        </nav>
      )}
    </header>
  )
}

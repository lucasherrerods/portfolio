import { Menu, Moon, Sun, X } from 'lucide-react'
import { useState } from 'react'
import { Container, perfil, useTema } from '../../shared'
import { links } from './links'

export function Cabecalho() {
  const { tema, alternar } = useTema()
  const [aberto, setAberto] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-borda bg-fundo/80 backdrop-blur">
      <a href="#projetos" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded-full focus:bg-superficie focus:px-4 focus:py-2">
        Pular para os projetos
      </a>
      <Container className="flex h-16 items-center justify-between">
        <a href="#" className="font-display text-lg font-semibold tracking-tight">
          {perfil.nome.toLowerCase()}<span className="text-primaria">.dev</span>
        </a>
        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex items-center gap-8 text-sm text-texto-suave">
            {links.map((l) => (
              <li key={l.href}><a href={l.href} className="hover:text-texto">{l.nome}</a></li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <button onClick={alternar} aria-label={tema === 'escuro' ? 'Usar tema claro' : 'Usar tema escuro'} className="grid size-10 place-items-center rounded-full text-texto-suave hover:text-texto">
            {tema === 'escuro' ? <Sun className="size-5" /> : <Moon className="size-5" />}
          </button>
          <button onClick={() => setAberto(!aberto)} aria-expanded={aberto} aria-controls="menu-movel" aria-label="Menu" className="grid size-10 place-items-center rounded-full text-texto-suave hover:text-texto md:hidden">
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

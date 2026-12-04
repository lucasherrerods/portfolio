import { ArrowUp } from 'lucide-react'
import { Container, perfil } from '../../shared'
import { links } from './links'

export function Rodape() {
  const contatos = [
    perfil.email && { nome: perfil.email, href: `mailto:${perfil.email}` },
    perfil.linkedin && { nome: 'LinkedIn ↗', href: perfil.linkedin },
    { nome: 'GitHub ↗', href: perfil.github },
  ].filter((c): c is { nome: string; href: string } => Boolean(c))

  return (
    <footer className="overflow-hidden bg-faixa-escura pt-16 text-faixa-texto">
      <Container>
        <div className="grid gap-12 sm:grid-cols-12">
          <div className="sm:col-span-5">
            <p className="flex items-center gap-3 font-display text-lg font-bold">
              <img src={perfil.foto} alt="" className="size-10 rounded-full object-cover" />
              {perfil.nome}
            </p>
            <p className="mt-4 max-w-[40ch] text-sm text-faixa-apagado">{perfil.cargo} · {perfil.local}</p>
          </div>
          <nav aria-label="Rodapé" className="sm:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-faixa-apagado">Navegação</p>
            <ul className="mt-4 space-y-2 text-sm">
              {links.map((l) => <li key={l.href}><a href={l.href} className="hover:text-faixa-suave">{l.nome}</a></li>)}
            </ul>
          </nav>
          <div className="sm:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-faixa-apagado">Contato</p>
            <ul className="mt-4 space-y-2 text-sm">
              {contatos.map((c) => (
                <li key={c.href}><a href={c.href} target="_blank" rel="noreferrer" className="hover:text-faixa-suave">{c.nome}</a></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-faixa-borda pt-6 text-sm text-faixa-apagado">
          <p>© {new Date().getFullYear()} {perfil.nome}. Feito com React, TypeScript e Tailwind.</p>
          <a href="#" className="inline-flex items-center gap-1 hover:text-faixa-texto">
            Voltar ao topo <ArrowUp className="size-4 opacity-70" aria-hidden />
          </a>
        </div>
      </Container>
      {/* Nome gigante em retícula de pontos, cortado pela borda de baixo. */}
      <p
        aria-hidden
        className="mt-16 select-none overflow-hidden text-center font-display text-[22vw] font-bold leading-[0.8] tracking-tighter text-transparent"
        style={{
          backgroundImage: 'radial-gradient(circle, var(--color-faixa-suave) 38%, transparent 42%)',
          backgroundSize: '7px 7px',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
        }}
      >
        {perfil.nome.toLowerCase()}
      </p>
    </footer>
  )
}

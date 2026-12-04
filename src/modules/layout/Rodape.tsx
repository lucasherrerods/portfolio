import { ArrowUp } from 'lucide-react'
import { Container, perfil } from '../../shared'

export function Rodape() {
  const contatos = [
    perfil.email && { nome: perfil.email, href: `mailto:${perfil.email}` },
    perfil.linkedin && { nome: 'LinkedIn ↗', href: perfil.linkedin },
    { nome: 'GitHub ↗', href: perfil.github },
  ].filter((c): c is { nome: string; href: string } => Boolean(c))

  return (
    <footer className="overflow-hidden bg-faixa-escura pt-10 text-faixa-texto">
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 font-mono text-xs text-faixa-apagado">
          <p>© {new Date().getFullYear()} {perfil.nome} · {perfil.local}</p>
          <ul className="flex gap-6">
            {contatos.map((c) => (
              <li key={c.href}><a href={c.href} target="_blank" rel="noreferrer" className="hover:text-faixa-texto">{c.nome}</a></li>
            ))}
          </ul>
          <a href="#" className="inline-flex items-center gap-1 hover:text-faixa-texto">voltar ao topo <ArrowUp className="size-3.5" aria-hidden /></a>
        </div>
      </Container>
      {/* Nome gigante em retícula de pontos, cortado pela borda de baixo. */}
      <p
        aria-hidden
        className="mt-12 select-none overflow-hidden text-center font-display text-[30vw] font-bold leading-[0.8] tracking-tighter text-transparent"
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

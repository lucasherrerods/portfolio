import { useTranslation } from 'react-i18next'
import { ArrowUp } from 'lucide-react'
import { Container, IconeDaTech, perfil } from '../../shared'

const botaoIcone = 'grid size-10 place-items-center rounded-full border border-faixa-borda text-faixa-apagado transition-colors hover:text-faixa-texto'

export function Rodape() {
  const { t } = useTranslation()
  const redes = [
    perfil.github && { nome: 'GitHub', href: perfil.github },
    perfil.linkedin && { nome: 'LinkedIn', href: perfil.linkedin },
  ].filter((r): r is { nome: string; href: string } => Boolean(r))

  return (
    <footer className="bg-faixa-escura pb-24 pt-10 text-faixa-texto sm:pb-10">
      <Container className="flex flex-wrap items-center justify-between gap-4">
        <p className="font-mono text-xs text-faixa-apagado">© {new Date().getFullYear()} {perfil.nomeCompleto} · {t('perfil.local')}</p>
        <ul className="flex items-center gap-2">
          {redes.map((r) => (
            <li key={r.nome}>
              <a href={r.href} target="_blank" rel="noreferrer" aria-label={r.nome} className={botaoIcone}>
                <IconeDaTech nome={r.nome} className="size-4" />
              </a>
            </li>
          ))}
          <li>
            <a href="#" aria-label={t('rodape.voltarAoTopo')} className={botaoIcone}>
              <ArrowUp className="size-4" aria-hidden />
            </a>
          </li>
        </ul>
      </Container>
    </footer>
  )
}

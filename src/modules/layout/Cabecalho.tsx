import { useTranslation } from 'react-i18next'
import { Download, Mail, Menu, Moon, Sun, X } from 'lucide-react'
import { useState } from 'react'
import { Container, perfil, useTema } from '../../shared'
import { CuboMontando } from '../cube'
import { links } from './links'
import { SeletorDeIdioma } from './SeletorDeIdioma'

export function Cabecalho() {
  const { t } = useTranslation()
  const { tema, alternar } = useTema()
  const [aberto, setAberto] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-faixa-escura/90 text-faixa-texto backdrop-blur">
      <a href="#projetos" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded-full focus:bg-faixa-texto focus:px-4 focus:py-2 focus:text-faixa-escura">
        {t('cabecalho.pular')}
      </a>
      <Container className="flex h-16 items-center justify-between">
        <a href="#" aria-label={t('cabecalho.voltarAoTopo', { nome: perfil.nomeCompleto })} className="grid size-12 place-items-center">
          <CuboMontando />
        </a>
        <nav aria-label={t('cabecalho.principal')} className="hidden md:block">
          <ul className="flex items-center gap-8 text-sm font-medium">
            {links.map((l) => (
              <li key={l.href}><a href={l.href} className="border-b-2 border-transparent py-1 text-faixa-apagado transition-colors hover:border-faixa-suave hover:text-faixa-texto">{t(l.chave)}</a></li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">

          {perfil.curriculo && (
            <a
              href={perfil.curriculo}
              download
              aria-label={t('cabecalho.baixarCv')}
              className="hidden items-center gap-1.5 rounded-full border border-faixa-borda px-3 py-1.5 text-xs font-semibold text-faixa-apagado transition-colors hover:border-faixa-suave hover:text-faixa-texto md:inline-flex"
            >
              <Download className="size-3.5" aria-hidden /> CV
            </a>
          )}
          <SeletorDeIdioma />
          {perfil.email && (
            <a
              href={`mailto:${perfil.email}`}
              aria-label={t('cabecalho.email')}
              title={perfil.email}
              className="hidden size-10 place-items-center rounded-full text-faixa-apagado hover:text-faixa-texto md:grid"
            >
              <Mail className="size-5" aria-hidden />
            </a>
          )}          <button onClick={alternar} aria-label={tema === 'escuro' ? t('cabecalho.temaClaro') : t('cabecalho.temaEscuro')} className="grid size-10 place-items-center rounded-full text-faixa-apagado hover:text-faixa-texto">
            {tema === 'escuro' ? <Sun className="size-5" /> : <Moon className="size-5" />}
          </button>
          <button onClick={() => setAberto(!aberto)} aria-expanded={aberto} aria-controls="menu-movel" aria-label={t('cabecalho.menu')} className="grid size-10 place-items-center rounded-full md:hidden">
            {aberto ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </Container>
      {aberto && (
        <nav id="menu-movel" aria-label={t('cabecalho.principal')} className="md:hidden">
          <Container>
            <ul className="flex flex-col gap-4 pb-6 pt-2">
              {links.map((l) => (
                <li key={l.href}><a href={l.href} onClick={() => setAberto(false)} className="text-lg">{t(l.chave)}</a></li>
              ))}
              {perfil.email && (
                <li>
                  <a href={`mailto:${perfil.email}`} onClick={() => setAberto(false)} className="inline-flex items-center gap-2 text-lg">
                    <Mail className="size-4" aria-hidden /> {t('cabecalho.email')}
                  </a>
                </li>
              )}
              {perfil.curriculo && (
                <li>
                  <a href={perfil.curriculo} download onClick={() => setAberto(false)} className="inline-flex items-center gap-2 text-lg">
                    <Download className="size-4" aria-hidden /> {t('cabecalho.baixarCv')}
                  </a>
                </li>
              )}
            </ul>
          </Container>
        </nav>
      )}
    </header>
  )
}

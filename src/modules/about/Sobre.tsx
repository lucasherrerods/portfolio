import { useTranslation } from 'react-i18next'
import { IconeDaTech, Pilula, Revelar, Secao, perfil } from '../../shared'
import { habilidades } from './dados'

export function Sobre() {
  const { t } = useTranslation()
  const paragrafos = t('sobre.paragrafos', { returnObjects: true }) as string[]
  const praticas = t('sobre.praticas', { returnObjects: true }) as string[]
  return (
    <Secao id="sobre" titulo={t('sobre.titulo', { returnObjects: true }) as [string, string]}>
      <div className="grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Revelar>
            <figure className="mx-auto max-w-xs -rotate-3 rounded-2xl border border-borda bg-superficie p-3 pb-4">
              <img src={perfil.fotoCasual} alt={t('sobre.foto', { nome: perfil.nomeCompleto })} className="aspect-square w-full rounded-xl object-cover" />
              <figcaption className="mt-3 text-center text-sm text-texto-suave">{t('sobre.legenda')}</figcaption>
            </figure>
            <div className="mt-12 space-y-4 text-texto-suave">
              {paragrafos.map((p) => <p key={p}>{p}</p>)}
            </div>
          </Revelar>
        </div>
        <div className="lg:col-span-8">
          <Revelar>
            <ul className="relative grid grid-cols-2 border-l border-t border-borda sm:grid-cols-4">
              {habilidades.map((h) => (
                <li key={h.nome} className="group relative flex items-center justify-center gap-3 border-b border-r border-borda px-3 py-5 text-sm font-medium transition-colors hover:bg-superficie">
                  <IconeDaTech nome={h.nome} className="size-5 shrink-0 text-texto-suave transition-colors group-hover:text-primaria" />
                  {h.chave ? t(h.chave) : h.nome}
                  <span aria-hidden className="absolute -bottom-[7px] -right-[4px] text-xs leading-none text-texto-suave">+</span>
                </li>
              ))}
            </ul>
          </Revelar>
          <ul className="mt-8 flex flex-wrap gap-2">
            {praticas.map((p) => <li key={p}><Pilula>{p}</Pilula></li>)}
          </ul>
        </div>
      </div>
    </Secao>
  )
}

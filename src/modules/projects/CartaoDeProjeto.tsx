import { useTranslation } from 'react-i18next'
import { ArrowRight, FolderGit2 } from 'lucide-react'
import { IconeDaTech } from '../../shared'
import { Capa } from './Capa'
import { ModalDoProjeto } from './ModalDoProjeto'
import type { Projeto } from './tipos'

export function CartaoDeProjeto({ projeto, grande }: { projeto: Projeto; grande?: boolean }) {
  const { t } = useTranslation()
  const principal = projeto.site ?? projeto.repositorio
  return (
    <article className="group relative flex h-full flex-col rounded-3xl border border-borda bg-superficie p-2 transition hover:border-primaria">
      {/* Raio interno = 24 − 8 = 16 (regra 14). */}
      <Capa projeto={projeto} grande={grande} />
      <div className="flex flex-1 flex-col p-4 sm:p-6">
        <p className="text-sm text-texto-suave">{t(`projetos.itens.${projeto.slug}.categoria`)}</p>
        <h3 className="mt-1 font-display text-2xl font-bold tracking-tight">
          <a href={principal} target="_blank" rel="noreferrer" className="after:absolute after:inset-0">
            {projeto.nome}
          </a>
        </h3>
        <p className="mt-2 max-w-[60ch] text-texto-suave">{t(`projetos.itens.${projeto.slug}.resumo`)}</p>
        <ModalDoProjeto projeto={projeto} />
        <ul aria-label="Stack" className="mt-6 flex flex-wrap gap-2">
          {projeto.stack.map((t) => (
            <li key={t} className="inline-flex items-center gap-1.5 rounded-full border border-borda px-3 py-1 text-xs font-medium text-texto-suave">
              <IconeDaTech nome={t} className="size-3.5" /> {t}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex items-center gap-6 pt-6 text-sm font-medium">
          <span className="inline-flex items-center gap-1 text-primaria">
            {projeto.site ? t('projetos.verProjeto') : t('projetos.verCodigo')}
            <ArrowRight className="size-4 opacity-70 transition group-hover:translate-x-1" aria-hidden />
          </span>
          {projeto.site && projeto.repositorio && (
            <a href={projeto.repositorio} target="_blank" rel="noreferrer" className="relative z-10 inline-flex items-center gap-1 text-texto-suave hover:text-texto">
              <FolderGit2 className="size-4 opacity-70" aria-hidden /> {t('projetos.codigo')}
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

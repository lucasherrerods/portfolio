import { ArrowRight, FolderGit2 } from 'lucide-react'
import { Capa } from './Capa'
import type { Projeto } from './tipos'

export function CartaoDeProjeto({ projeto, grande }: { projeto: Projeto; grande?: boolean }) {
  const principal = projeto.site ?? projeto.repositorio
  const meta = [
    ['Papel', projeto.papel],
    ['Ano', String(projeto.ano)],
    ['Stack', projeto.stack.slice(0, 2).join(', ')],
  ]
  return (
    <article className="group relative flex h-full flex-col rounded-3xl border border-borda bg-superficie p-2 transition hover:border-primaria">
      {/* Raio interno = 24 − 8 = 16 (regra 14). */}
      <Capa projeto={projeto} grande={grande} />
      <div className="flex flex-1 flex-col p-4 sm:p-6">
        <p className="text-sm text-texto-suave">{projeto.categoria}</p>
        <h3 className="mt-1 font-display text-2xl font-bold tracking-tight">
          <a href={principal} target="_blank" rel="noreferrer" className="after:absolute after:inset-0">
            {projeto.nome}
          </a>
        </h3>
        <p className="mt-2 max-w-[60ch] text-texto-suave">{projeto.resumo}</p>
        <dl className="mt-6 grid grid-cols-3 gap-4">
          {meta.map(([rotulo, valor]) => (
            <div key={rotulo}>
              <dt className="text-xs font-semibold uppercase tracking-wider text-texto-suave">{rotulo}</dt>
              <dd className="mt-1 text-sm font-medium">{valor}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-auto flex items-center gap-6 pt-6 text-sm font-medium">
          <span className="inline-flex items-center gap-1 text-primaria">
            {projeto.site ? 'Ver projeto' : 'Ver código'}
            <ArrowRight className="size-4 opacity-70 transition group-hover:translate-x-1" aria-hidden />
          </span>
          {projeto.site && projeto.repositorio && (
            <a href={projeto.repositorio} target="_blank" rel="noreferrer" className="relative z-10 inline-flex items-center gap-1 text-texto-suave hover:text-texto">
              <FolderGit2 className="size-4 opacity-70" aria-hidden /> Código
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

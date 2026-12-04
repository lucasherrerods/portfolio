import { ArrowUpRight, FolderGit2 } from 'lucide-react'
import type { Projeto } from './tipos'

export function CartaoDeProjeto({ projeto }: { projeto: Projeto }) {
  const principal = projeto.site ?? projeto.repositorio
  return (
    <article className="group relative flex h-full flex-col rounded-3xl border border-borda bg-superficie p-2 transition hover:border-texto-suave">
      {/* Raio interno = 24 − 8 = 16 (regra 24). */}
      <div className="grid aspect-[16/9] place-items-center overflow-hidden rounded-2xl bg-primaria-suave">
        {projeto.imagem ? (
          <img src={projeto.imagem} alt="" className="size-full object-cover" loading="lazy" />
        ) : (
          <span className="font-display text-3xl font-semibold tracking-tight text-primaria">{projeto.nome}</span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-sm text-texto-suave">{projeto.categoria}</p>
        <h3 className="mt-1 font-display text-xl font-semibold tracking-tight">
          <a href={principal} target="_blank" rel="noreferrer" className="after:absolute after:inset-0">
            {projeto.nome}
          </a>
        </h3>
        <p className="mt-2 text-texto-suave">{projeto.resumo}</p>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tecnologias">
          {projeto.stack.map((t) => (
            <li key={t} className="rounded-full border border-borda px-3 py-1 text-sm text-texto-suave">{t}</li>
          ))}
        </ul>
        <div className="mt-auto flex items-center gap-4 pt-6 text-sm">
          {projeto.site && (
            <span className="inline-flex items-center gap-1 font-medium text-primaria">
              Ver projeto <ArrowUpRight className="size-4 opacity-70 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </span>
          )}
          {projeto.repositorio && (
            <a
              href={projeto.repositorio}
              target="_blank"
              rel="noreferrer"
              className="relative z-10 inline-flex items-center gap-1 text-texto-suave hover:text-texto"
            >
              <FolderGit2 className="size-4 opacity-70" aria-hidden /> Código
            </a>
          )}
          <span className="ml-auto text-texto-suave">{projeto.ano}</span>
        </div>
      </div>
    </article>
  )
}

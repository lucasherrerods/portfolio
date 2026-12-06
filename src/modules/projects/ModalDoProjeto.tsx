import { useTranslation } from 'react-i18next'
import { Info, X } from 'lucide-react'
import { useRef } from 'react'
import type { Projeto } from './tipos'

// Botão "Como funciona" que abre um <dialog> nativo: foco preso, Esc fecha e o fundo escurece.
// No celular vira uma folha que sobe de baixo; a partir de sm, um cartão no centro.
// A entrada é em CSS (classe modal-painel em tokens.css): roda ao abrir o <dialog>, sem JS.
export function ModalDoProjeto({ projeto }: { projeto: Projeto }) {
  const { t } = useTranslation()
  const texto = (campo: string) => `projetos.itens.${projeto.slug}.${campo}`
  const ref = useRef<HTMLDialogElement>(null)

  function abrir() {
    // Trava a página por trás, senão o toque rola o fundo no iOS.
    document.documentElement.style.overflow = 'hidden'
    ref.current?.showModal()
  }

  return (
    <>
      <button
        type="button"
        onClick={abrir}
        className="relative z-10 mt-4 inline-flex cursor-pointer items-center gap-1.5 self-start text-sm font-medium text-primaria hover:underline"
      >
        <Info className="size-4" aria-hidden /> {t('projetos.comoFunciona')}
      </button>
      <dialog
        ref={ref}
        onClose={() => (document.documentElement.style.overflow = '')}
        aria-labelledby={`modal-${projeto.slug}`}
        // Clique fora do conteúdo (no fundo) fecha.
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="mx-0 mb-0 mt-auto w-full max-w-none overflow-visible bg-transparent p-0 text-texto outline-none backdrop:bg-black/70 backdrop:backdrop-blur-sm sm:m-auto sm:w-[min(42rem,calc(100%-2rem))]"
      >
        <div className="modal-painel flex max-h-[88dvh] flex-col overflow-hidden rounded-t-3xl border border-b-0 border-borda bg-superficie sm:max-h-[85vh] sm:rounded-3xl sm:border-b">
          <span aria-hidden className="mx-auto mt-3 h-1 w-10 shrink-0 rounded-full bg-borda sm:hidden" />
          <header className="flex shrink-0 items-start justify-between gap-4 border-b border-borda px-5 pb-4 pt-3 sm:px-8 sm:pt-8">
            <div className="min-w-0">
              <p className="text-sm text-texto-suave">{t(texto('categoria'))}</p>
              <h3 id={`modal-${projeto.slug}`} className="mt-0.5 font-display text-xl font-bold tracking-tight sm:text-2xl">
                {projeto.nome}
              </h3>
              <p className="mt-0.5 text-xs text-texto-suave">{t(texto('papel'))} · {projeto.ano}</p>
            </div>
            <button
              type="button"
              onClick={() => ref.current?.close()}
              aria-label={t('projetos.fechar')}
              className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-full border border-borda text-texto-suave hover:text-texto"
            >
              <X className="size-4" aria-hidden />
            </button>
          </header>
          <div className="overflow-y-auto overscroll-contain px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-5 sm:px-8 sm:pb-8">
            <div className="space-y-4 text-[15px] leading-relaxed text-texto-suave sm:text-base">
              {(t(texto('detalhes'), { returnObjects: true }) as string[]).map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <h4 className="mt-8 text-xs font-semibold uppercase tracking-wider text-texto-suave">{t('projetos.destaques')}</h4>
            <ul className="mt-3 space-y-2 text-sm text-texto-suave">
              {(t(texto('destaques'), { returnObjects: true }) as string[]).map((d) => (
                <li key={d} className="flex gap-2">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primaria" aria-hidden />
                  {d}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex gap-6 text-sm font-medium">
              {projeto.site && <a href={projeto.site} target="_blank" rel="noreferrer" className="text-primaria hover:underline">{t('projetos.verProjeto')}</a>}
              {projeto.repositorio && <a href={projeto.repositorio} target="_blank" rel="noreferrer" className="text-texto-suave hover:text-texto">{t('projetos.codigo')}</a>}
            </div>
          </div>
        </div>
      </dialog>
    </>
  )
}

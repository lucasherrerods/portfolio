import { useTranslation } from 'react-i18next'
import { Info, X } from 'lucide-react'
import { motion } from 'motion/react'
import { useRef, useState } from 'react'
import type { Projeto } from './tipos'

// Botão "Como funciona" que abre um <dialog> nativo: foco preso, Esc fecha e o fundo escurece.
export function ModalDoProjeto({ projeto }: { projeto: Projeto }) {
  const { t } = useTranslation()
  const texto = (campo: string) => `projetos.itens.${projeto.slug}.${campo}`
  const ref = useRef<HTMLDialogElement>(null)
  // Remonta o conteúdo a cada abertura para a animação rodar de novo.
  const [aberto, setAberto] = useState(false)
  return (
    <>
      <button
        type="button"
        onClick={() => {
          setAberto(true)
          ref.current?.showModal()
        }}
        className="relative z-10 mt-4 inline-flex cursor-pointer items-center gap-1.5 self-start text-sm font-medium text-primaria hover:underline"
      >
        <Info className="size-4" aria-hidden /> {t('projetos.comoFunciona')}
      </button>
      <dialog
        ref={ref}
        onClose={() => setAberto(false)}
        aria-labelledby={`modal-${projeto.slug}`}
        // Clique fora do conteúdo (no fundo) fecha.
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="m-auto w-[min(42rem,calc(100%-2rem))] overflow-visible bg-transparent p-0 text-texto backdrop:bg-black/70 backdrop:backdrop-blur-sm"
      >
        {aberto && (
        <motion.div
          className="max-h-[85vh] overflow-y-auto rounded-3xl border border-borda bg-superficie p-6 sm:p-8"
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm text-texto-suave">{t(texto('categoria'))}</p>
              <h3 id={`modal-${projeto.slug}`} className="mt-1 font-display text-2xl font-bold tracking-tight">
                {projeto.nome}
              </h3>
              <p className="mt-1 text-xs text-texto-suave">{t(texto('papel'))} · {projeto.ano}</p>
            </div>
            <button
              type="button"
              onClick={() => ref.current?.close()}
              aria-label={t('projetos.fechar')}
              className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-full border border-borda text-texto-suave hover:text-texto"
            >
              <X className="size-4" aria-hidden />
            </button>
          </div>
          <div className="mt-6 space-y-4 leading-relaxed text-texto-suave">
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
        </motion.div>
        )}
      </dialog>
    </>
  )
}

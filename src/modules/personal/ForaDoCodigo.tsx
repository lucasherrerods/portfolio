import { useTranslation } from 'react-i18next'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { motion } from 'motion/react'
import { useRef, useState } from 'react'
import { Revelar, Secao } from '../../shared'
import { PerfilXadrez } from '../chess'
import { CartaoJogos } from './CartaoJogos'
import { CartaoMusica } from './CartaoMusica'
import { abas, type Aba } from './dados'
import { girar } from './girar'

const setaBotao = 'grid size-10 place-items-center rounded-full border border-borda text-texto-suave transition-colors hover:border-texto-suave hover:text-texto'

export function ForaDoCodigo() {
  const { t } = useTranslation()
  const [atual, setAtual] = useState(0)
  const abaRefs = useRef<(HTMLButtonElement | null)[]>([])
  const aba = abas[atual]

  function ir(indice: number, foco = false) {
    setAtual(indice)
    if (foco) abaRefs.current[indice]?.focus()
  }

  function passo(delta: number, foco = false) {
    const indice = girar(atual, delta, abas.length)
    setAtual(indice)
    if (foco) abaRefs.current[indice]?.focus()
  }

  return (
    <Secao
      id="pessoal"
      titulo={t('pessoal.titulo', { returnObjects: true }) as [string, string]}
      acao={
        <div className="flex gap-2">
          <button onClick={() => passo(-1)} aria-label={t('pessoal.anterior')} className={setaBotao}><ChevronLeft className="size-5" /></button>
          <button onClick={() => passo(1)} aria-label={t('pessoal.proximo')} className={setaBotao}><ChevronRight className="size-5" /></button>
        </div>
      }
    >
      <Revelar>
        <div role="tablist" aria-label={t('pessoal.interesses')} className="flex flex-wrap gap-2">
          {abas.map((a, i) => {
            const ativa = i === atual
            const Icone = a.icone
            return (
              <button
                key={a.id}
                ref={(el) => { abaRefs.current[i] = el }}
                role="tab"
                id={`aba-${a.id}`}
                aria-selected={ativa}
                aria-controls="painel-pessoal"
                tabIndex={ativa ? 0 : -1}
                onClick={() => ir(i)}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowRight') passo(1, true)
                  if (e.key === 'ArrowLeft') passo(-1, true)
                }}
                className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium transition-colors ${
                  ativa ? 'border-primaria bg-primaria-suave text-texto' : 'border-borda text-texto-suave hover:text-texto'
                }`}
              >
                <Icone className="size-4 opacity-70" aria-hidden /> {t(`pessoal.abas.${a.id}.nome`)}
              </button>
            )
          })}
        </div>

        {/* Todos os painéis ficam na mesma célula da grade: a altura é a do maior e não muda ao trocar de aba. */}
        <div id="painel-pessoal" role="tabpanel" aria-labelledby={`aba-${aba.id}`} className="mt-10 grid overflow-hidden">
          {abas.map((a, i) => {
            const ativa = i === atual
            return (
              <motion.div
                key={a.id}
                inert={!ativa}
                aria-hidden={!ativa}
                initial={false}
                animate={{ opacity: ativa ? 1 : 0, x: ativa ? 0 : i < atual ? -40 : 40 }}
                transition={{ duration: 0.3, ease: 'easeOut', delay: ativa ? 0.1 : 0 }}
                className={`grid gap-12 [grid-area:1/1] lg:grid-cols-12 ${ativa ? '' : 'pointer-events-none'}`}
              >
                <div className="space-y-4 text-lg text-texto-suave lg:col-span-5">
                  {(t(`pessoal.abas.${a.id}.paragrafos`, { returnObjects: true }) as string[]).map((p) => <p key={p}>{p}</p>)}
                </div>
                <div className="lg:col-span-7">
                  <Cartao id={a.id} />
                </div>
              </motion.div>
            )
          })}
        </div>

        <div className="mt-10 flex justify-center gap-2" aria-hidden>
          {abas.map((a, i) => (
            <span key={a.id} className={`h-1.5 rounded-full transition-all ${i === atual ? 'w-8 bg-primaria' : 'w-1.5 bg-borda'}`} />
          ))}
        </div>
      </Revelar>
    </Secao>
  )
}

const cartoes: Record<Aba['id'], () => React.JSX.Element> = {
  xadrez: PerfilXadrez,
  musica: CartaoMusica,
  jogos: CartaoJogos,
}

function Cartao({ id }: { id: Aba['id'] }) {
  const Componente = cartoes[id]
  return <Componente />
}

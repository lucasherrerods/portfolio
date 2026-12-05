import { ChevronLeft, ChevronRight } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useRef, useState } from 'react'
import { Revelar, Secao } from '../../shared'
import { PerfilXadrez } from '../chess'
import { CartaoJogos } from './CartaoJogos'
import { CartaoMusica } from './CartaoMusica'
import { abas, type Aba } from './dados'
import { girar } from './girar'

const setaBotao = 'grid size-10 place-items-center rounded-full border border-borda text-texto-suave transition-colors hover:border-texto-suave hover:text-texto'

export function ForaDoCodigo() {
  const [atual, setAtual] = useState(0)
  const [direcao, setDirecao] = useState(1)
  const abaRefs = useRef<(HTMLButtonElement | null)[]>([])
  const aba = abas[atual]

  function ir(indice: number, foco = false) {
    setDirecao(indice > atual ? 1 : -1)
    setAtual(indice)
    if (foco) abaRefs.current[indice]?.focus()
  }

  function passo(delta: number, foco = false) {
    const indice = girar(atual, delta, abas.length)
    setDirecao(delta)
    setAtual(indice)
    if (foco) abaRefs.current[indice]?.focus()
  }

  return (
    <Secao
      id="pessoal"
      titulo={['Fora do', 'código']}
      acao={
        <div className="flex gap-2">
          <button onClick={() => passo(-1)} aria-label="Anterior" className={setaBotao}><ChevronLeft className="size-5" /></button>
          <button onClick={() => passo(1)} aria-label="Próximo" className={setaBotao}><ChevronRight className="size-5" /></button>
        </div>
      }
    >
      <Revelar>
        <div role="tablist" aria-label="Interesses" className="flex flex-wrap gap-2">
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
                <Icone className="size-4 opacity-70" aria-hidden /> {a.nome}
              </button>
            )
          })}
        </div>

        <div id="painel-pessoal" role="tabpanel" aria-labelledby={`aba-${aba.id}`} className="relative mt-10 overflow-hidden">
          <AnimatePresence mode="wait" custom={direcao} initial={false}>
            <motion.div
              key={aba.id}
              custom={direcao}
              initial={{ opacity: 0, x: 40 * direcao }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 * direcao }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="grid gap-12 lg:grid-cols-12"
            >
              <div className="space-y-4 text-lg text-texto-suave lg:col-span-5">
                {aba.paragrafos.map((p) => <p key={p}>{p}</p>)}
              </div>
              <div className="lg:col-span-7">
                <Cartao id={aba.id} />
              </div>
            </motion.div>
          </AnimatePresence>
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

import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { lances, partida } from './dados'
import { casaParaXY, posicaoApos } from './partida'
import { Casas, corDoLance, estiloDaPeca, simbolos } from './visual'

const PASSO = 1100
const PAUSA_FINAL = 3500

// Reproduz a partida lance a lance enquanto está na tela; no fim, espera e recomeça.
export function Tabuleiro() {
  const ref = useRef<HTMLDivElement>(null)
  const naTela = useInView(ref, { margin: '-40px' })
  const reduzir = useReducedMotion()
  const [feitos, setFeitos] = useState(reduzir ? lances.length : 0)

  useEffect(() => {
    if (!naTela || reduzir) return
    const fim = feitos === lances.length
    const tempo = setTimeout(() => setFeitos(fim ? 0 : feitos + 1), fim ? PAUSA_FINAL : PASSO)
    return () => clearTimeout(tempo)
  }, [naTela, reduzir, feitos])

  const pecas = posicaoApos(lances, feitos)
  const ultimo = lances[feitos - 1]
  const numero = Math.ceil(feitos / 2)
  const legenda = ultimo ? `${numero}.${feitos % 2 === 0 ? '..' : ''} ${ultimo.san}` : 'posição inicial'
  const destaque = ultimo ? [ultimo.de, ultimo.para] : []

  return (
    <figure ref={ref} className="mx-auto w-full max-w-xs">
      <div
        role="img"
        aria-label={`Tabuleiro de xadrez reproduzindo ${partida.titulo}. Lance atual: ${legenda}.`}
        className="relative aspect-square overflow-hidden rounded-xl border border-borda"
      >
        <Casas destaques={Object.fromEntries(destaque.map((c) => [c, corDoLance]))} />
        <AnimatePresence>
        {pecas.map((p) => {
          const { x, y } = casaParaXY(p.casa)
          return (
            <motion.span
              key={p.id}
              aria-hidden
              className="absolute grid size-[12.5%] place-items-center text-[clamp(1.25rem,7vw,2rem)] leading-none"
              style={estiloDaPeca(p.cor)}
              initial={false}
              animate={{ left: `${x * 12.5}%`, top: `${y * 12.5}%` }}
              exit={{ opacity: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 26 }}
            >
              {simbolos[p.tipo]}
            </motion.span>
          )
        })}
        </AnimatePresence>
      </div>
      <figcaption className="mt-4 flex items-baseline justify-between gap-4 text-sm">
        <span>
          <span className="font-semibold">{partida.titulo}</span>
          <span className="block text-texto-suave">{partida.jogadores} · {partida.local}</span>
        </span>
        <span aria-live="polite" className="whitespace-nowrap rounded-full bg-primaria-suave px-3 py-1 font-mono">
          {legenda}
        </span>
      </figcaption>
    </figure>
  )
}

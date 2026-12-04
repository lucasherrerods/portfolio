import { motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { mateDaAbertura } from './dados'
import { aplicarLance, casaParaXY, montarPosicao } from './partida'
import { ATRASO_DA_ONDA, Casas, corDoLance, distancia, estiloDaPeca, simbolos } from './visual'

const INICIO = 700
const POR_LANCE = 480
const SEGURA_O_MATE = 1100
const DURACAO_DA_ONDA = 8 * ATRASO_DA_ONDA + 0.4

const { inicio, lances, perspectiva, titulo, jogadores, local } = mateDaAbertura
const invertido = perspectiva === 'pretas'
const posicoes = lances.reduce((lista, lance) => [...lista, aplicarLance(lista.at(-1)!, lance)], [montarPosicao(inicio)])
const casaDoRei = posicoes.at(-1)!.find((p) => p.tipo === 'k' && p.cor === 'brancas')!.casa
const origemDaOnda = casaParaXY(casaDoRei, invertido)

const onde = (casa: string) => {
  const { x, y } = casaParaXY(casa, invertido)
  return { left: `${x * 12.5}%`, top: `${y * 12.5}%` }
}

type Fase = 'jogando' | 'mate' | 'saindo'

// Só o tabuleiro: a partida anda, o rei tomba e o próprio tabuleiro se desfaz a partir dele.
export function MateDeAbertura({ aoTerminar }: { aoTerminar: () => void }) {
  const [feitos, setFeitos] = useState(0)
  const [fase, setFase] = useState<Fase>('jogando')

  useEffect(() => {
    let espera: number
    let proximo: () => void
    if (fase === 'jogando') {
      espera = feitos === 0 ? INICIO : POR_LANCE
      proximo = () => {
        setFeitos(feitos + 1)
        if (feitos + 1 === lances.length) setFase('mate')
      }
    } else if (fase === 'mate') {
      espera = SEGURA_O_MATE
      proximo = () => setFase('saindo')
    } else {
      espera = DURACAO_DA_ONDA * 1000
      proximo = aoTerminar
    }
    const tempo = setTimeout(proximo, espera)
    return () => clearTimeout(tempo)
  }, [feitos, fase, aoTerminar])

  const pecas = posicoes[feitos]
  const ultimo = lances[feitos - 1]
  const mate = fase !== 'jogando'
  const saindo = fase === 'saindo'

  const destaques: Record<string, string> = {}
  if (ultimo) {
    destaques[ultimo.de] = corDoLance
    destaques[ultimo.para] = corDoLance
  }
  if (mate) destaques[casaDoRei] = 'var(--color-casa-mate)'

  return (
    <motion.div
      role="img"
      aria-label={`${titulo}, ${jogadores}, ${local}: as pretas dão xeque-mate com ${lances.at(-1)!.san}`}
      className="relative aspect-square w-[min(86vh,92vw)]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <Casas destaques={destaques} invertido={invertido} desfazerDe={saindo ? origemDaOnda : undefined} />
      {pecas.map((p) => {
        const xy = casaParaXY(p.casa, invertido)
        const saltou = p.tipo === 'n' && ultimo?.para === p.casa
        const tomba = mate && p.casa === casaDoRei
        const atrasoNaOnda = distancia(xy, origemDaOnda) * ATRASO_DA_ONDA
        return (
          <motion.span
            key={p.id}
            aria-hidden
            className="absolute grid size-[12.5%] place-items-center text-[min(8.5vh,9vw)] leading-none"
            style={estiloDaPeca(p.cor)}
            initial={onde(p.casa)}
            animate={{
              ...onde(p.casa),
              // O cavalo salta em arco; o y muda um pouco a cada lance para o arco tocar de novo.
              y: saltou ? ['0%', `${-40 - feitos * 0.01}%`, '0%'] : '0%',
              rotate: tomba ? 90 : 0,
              scale: saindo ? 0 : 1,
              opacity: saindo ? 0 : 1,
            }}
            transition={{
              default: { duration: 0.36, ease: [0.4, 0, 0.2, 1] },
              rotate: { delay: 0.35, type: 'spring', stiffness: 180, damping: 14 },
              scale: { delay: saindo ? atrasoNaOnda : 0, duration: 0.3 },
              opacity: { delay: saindo ? atrasoNaOnda : 0, duration: 0.3 },
            }}
          >
            {simbolos[p.tipo]}
          </motion.span>
        )
      })}
    </motion.div>
  )
}

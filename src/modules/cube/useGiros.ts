import { useReducedMotion } from 'motion/react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { aplicar, detalhar, type Movimento, type Peca } from './cubo'

// Fila de giros animados: cada movimento roda a camada em `duracao` ms e só então entra no estado.
export function useGiros(inicial: Peca[], duracao = 200) {
  const parado = useReducedMotion()
  const [pecas, setPecas] = useState(inicial)
  const [giro, setGiro] = useState<Movimento | null>(null)
  const [angulo, setAngulo] = useState(0)
  const fila = useRef<Movimento[]>([])
  const estado = useRef(inicial)

  useEffect(() => {
    let quadro = 0
    let atual: { movimento: Movimento; inicio: number } | null = null

    function concluir(m: Movimento) {
      estado.current = aplicar(estado.current, m)
      setPecas(estado.current)
      setGiro(null)
      setAngulo(0)
    }

    function passo(agora: number) {
      if (!atual && fila.current.length) {
        const movimento = fila.current.shift()!
        if (parado) concluir(movimento)
        else {
          atual = { movimento, inicio: agora }
          setGiro(movimento)
        }
      }
      if (atual) {
        const t = Math.min(1, (agora - atual.inicio) / duracao)
        setAngulo(detalhar(atual.movimento).quartos * 90 * (1 - (1 - t) ** 3))
        if (t >= 1) {
          concluir(atual.movimento)
          atual = null
        }
      }
      quadro = requestAnimationFrame(passo)
    }
    quadro = requestAnimationFrame(passo)
    return () => cancelAnimationFrame(quadro)
  }, [parado, duracao])

  const executar = useCallback((movimentos: Movimento[]) => {
    fila.current.push(...movimentos)
  }, [])

  return { pecas, giro, angulo, executar }
}

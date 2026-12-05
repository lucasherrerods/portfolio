import { useEffect, useRef } from 'react'
import { aplicarVarios, cuboResolvido, inverso, inverter, movimentosAte, type Movimento } from './cubo'
import { Cubo3D } from './Cubo3D'
import { embaralhamento } from './dados'
import { useGiros } from './useGiros'

const solucao = inverter(embaralhamento)
const embaralhado = aplicarVarios(cuboResolvido(), embaralhamento)

// Cubo do header: começa embaralhado e se resolve um giro por vez conforme a página desce,
// sempre girando no ar, como na mão de quem está montando.
export function CuboMontando() {
  const { pecas, giro, angulo, executar } = useGiros(embaralhado)
  // Quantos movimentos da solução já foram pedidos (feitos ou na fila).
  const pedidos = useRef(0)

  useEffect(() => {
    function medir() {
      const altura = document.documentElement.scrollHeight - innerHeight
      const alvo = movimentosAte(altura > 0 ? scrollY / altura : 0, solucao.length)
      const novos: Movimento[] = []
      while (pedidos.current < alvo) novos.push(solucao[pedidos.current++])
      while (pedidos.current > alvo) novos.push(inverso(solucao[--pedidos.current]))
      if (novos.length) executar(novos)
    }
    medir()
    addEventListener('scroll', medir, { passive: true })
    addEventListener('resize', medir)
    return () => {
      removeEventListener('scroll', medir)
      removeEventListener('resize', medir)
    }
  }, [executar])

  return (
    <span aria-hidden className="pointer-events-none">
      <Cubo3D pecas={pecas} giro={giro} angulo={angulo} lado={10} borda={1} girando />
    </span>
  )
}

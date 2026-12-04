import { describe, expect, it } from 'vitest'
import { etapaAtual } from './etapaAtual'

const etapas = [
  { id: 'a', nome: 'A' },
  { id: 'b', nome: 'B' },
  { id: 'c', nome: 'C' },
]

describe('etapaAtual', () => {
  it('sem nada visto, não há etapa', () => {
    expect(etapaAtual(etapas, new Set())).toEqual({ indice: -1, etapa: null, concluido: false })
  })

  it('usa a mais avançada já vista, mesmo fora de ordem', () => {
    expect(etapaAtual(etapas, new Set(['b', 'a'])).etapa?.id).toBe('b')
  })

  it('conclui ao chegar na última', () => {
    expect(etapaAtual(etapas, new Set(['c'])).concluido).toBe(true)
  })
})

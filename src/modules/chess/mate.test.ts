import { describe, expect, it } from 'vitest'
import { mateDaAbertura } from './dados'
import { aplicarLance, casaParaXY, casasNoCaminho, lanceValido, montarPosicao, type Peca } from './partida'

const { inicio, lances } = mateDaAbertura
const em = (pecas: Peca[], casa: string) => pecas.find((p) => p.casa === casa)

describe('mate da abertura (Byrne × Fischer)', () => {
  it('cada lance tem o desenho certo para a peça e alterna as cores', () => {
    let pecas = montarPosicao(inicio)
    lances.forEach((lance, i) => {
      expect(lanceValido(pecas, lance), lance.san).toBe(true)
      expect(em(pecas, lance.de)?.cor).toBe(i % 2 === 0 ? 'pretas' : 'brancas')
      pecas = aplicarLance(pecas, lance)
    })
  })

  it('termina na posição do mate', () => {
    const final = lances.reduce(aplicarLance, montarPosicao(inicio))
    expect(em(final, 'c1')).toMatchObject({ tipo: 'k', cor: 'brancas' })
    expect(em(final, 'c2')).toMatchObject({ tipo: 'r', cor: 'pretas' })
    expect(em(final, 'c3')).toMatchObject({ tipo: 'n', cor: 'pretas' })
    expect(em(final, 'b3')).toMatchObject({ tipo: 'b', cor: 'pretas' })
    expect(em(final, 'b4')).toMatchObject({ tipo: 'b', cor: 'pretas' })
  })

  it('a torre em c2 está protegida pelo bispo de b3', () => {
    const final = lances.reduce(aplicarLance, montarPosicao(inicio))
    expect(lanceValido(final.filter((p) => p.casa !== 'c2'), { de: 'b3', para: 'c2', san: '' })).toBe(true)
  })
})

describe('lanceValido', () => {
  const pecas = montarPosicao(['Ra1', 'Pa3', 'Bc1', 'Nb1'])

  it('torre não atravessa peça', () => {
    expect(lanceValido(pecas, { de: 'a1', para: 'a5', san: '' })).toBe(false)
    expect(lanceValido(pecas, { de: 'a1', para: 'a2', san: '' })).toBe(true)
  })

  it('não captura peça da mesma cor', () => {
    expect(lanceValido(pecas, { de: 'b1', para: 'a3', san: '' })).toBe(false)
  })

  it('bispo só na diagonal', () => {
    expect(lanceValido(pecas, { de: 'c1', para: 'e3', san: '' })).toBe(true)
    expect(lanceValido(pecas, { de: 'c1', para: 'c4', san: '' })).toBe(false)
  })
})

describe('casasNoCaminho', () => {
  it('lista as casas da diagonal', () => {
    expect(casasNoCaminho('d3', 'h7')).toEqual(['e4', 'f5', 'g6'])
  })

  it('recusa caminho torto', () => {
    expect(() => casasNoCaminho('a1', 'b3')).toThrow()
  })
})

describe('casaParaXY', () => {
  it('a8 fica no canto de cima', () => {
    expect(casaParaXY('a8')).toEqual({ x: 0, y: 0 })
  })
})

describe('casaParaXY invertido', () => {
  it('h1 vai para o canto de cima à esquerda', () => {
    expect(casaParaXY('h1', true)).toEqual({ x: 0, y: 0 })
    expect(casaParaXY('a8', true)).toEqual({ x: 7, y: 7 })
  })
})

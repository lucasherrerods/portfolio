import { describe, expect, it } from 'vitest'
import { lances } from './dados'
import { aplicarLance, casaParaXY, posicaoApos, posicaoInicial } from './partida'

const em = (pecas: ReturnType<typeof posicaoInicial>, casa: string) => pecas.find((p) => p.casa === casa)

describe('partida', () => {
  it('começa com 32 peças', () => {
    expect(posicaoInicial()).toHaveLength(32)
  })

  it('captura tira a peça do destino', () => {
    const pecas = posicaoApos(lances, 7) // 4.dxe5
    expect(pecas).toHaveLength(31)
    expect(em(pecas, 'e5')?.cor).toBe('brancas')
  })

  it('roque grande leva a torre para d1', () => {
    const pecas = posicaoApos(lances, 23)
    expect(em(pecas, 'c1')?.tipo).toBe('k')
    expect(em(pecas, 'd1')?.tipo).toBe('r')
    expect(em(pecas, 'a1')).toBeUndefined()
  })

  it('a partida inteira termina com a torre branca em d8', () => {
    const final = posicaoApos(lances, lances.length)
    expect(em(final, 'd8')).toMatchObject({ tipo: 'r', cor: 'brancas' })
    expect(em(final, 'e8')).toMatchObject({ tipo: 'k', cor: 'pretas' })
  })

  it('recusa lance de casa vazia', () => {
    expect(() => aplicarLance(posicaoInicial(), { de: 'e4', para: 'e5', san: '' })).toThrow()
  })

  it('converte casa em coordenada com a8 no canto de cima', () => {
    expect(casaParaXY('a8')).toEqual({ x: 0, y: 0 })
    expect(casaParaXY('h1')).toEqual({ x: 7, y: 7 })
  })
})

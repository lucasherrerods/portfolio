import { describe, expect, it } from 'vitest'
import { resumirRatings } from './ratings'

const stats = {
  chess_rapid: { last: { rating: 1168 }, best: { rating: 1226 }, record: { win: 722, loss: 610, draw: 58 } },
  chess_blitz: { last: { rating: 681 }, best: { rating: 719 }, record: { win: 293, loss: 246, draw: 24 } },
  chess_bullet: { last: { rating: 711 }, best: { rating: 711 }, record: { win: 1, loss: 0, draw: 0 } },
  tactics: { highest: { rating: 1557 } },
}

describe('resumirRatings', () => {
  it('lista os modos com partidas suficientes, do mais jogado ao menos', () => {
    const r = resumirRatings(stats)
    expect(r.modos.map((m) => m.nome)).toEqual(['Rápida', 'Blitz'])
    expect(r.modos[0]).toEqual({ nome: 'Rápida', atual: 1168, melhor: 1226 })
  })

  it('soma as partidas de todos os modos', () => {
    expect(resumirRatings(stats).partidas).toBe(722 + 610 + 58 + 293 + 246 + 24 + 1)
  })

  it('inclui o recorde de táticas', () => {
    expect(resumirRatings(stats).taticas).toBe(1557)
  })

  it('resposta vazia ou estranha não quebra', () => {
    expect(resumirRatings({})).toEqual({ modos: [], partidas: 0, taticas: null })
    expect(resumirRatings(null)).toEqual({ modos: [], partidas: 0, taticas: null })
  })
})

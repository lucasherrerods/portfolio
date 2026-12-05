import { describe, expect, it } from 'vitest'
import { aplicar, aplicarVarios, cuboResolvido, estaResolvido, inverter, movimentosAte } from './cubo'

describe('cubo', () => {
  it('começa resolvido, com 26 peças', () => {
    const c = cuboResolvido()
    expect(c).toHaveLength(26)
    expect(estaResolvido(c)).toBe(true)
  })

  it('um giro tira do lugar e quatro iguais voltam ao começo', () => {
    const c = cuboResolvido()
    expect(estaResolvido(aplicar(c, 'R'))).toBe(false)
    expect(estaResolvido(aplicarVarios(c, ['U', 'U', 'U', 'U']))).toBe(true)
  })

  it('o giro só mexe nas 9 peças da camada', () => {
    const c = cuboResolvido()
    const depois = aplicar(c, 'F')
    const mexidas = depois.filter((p, i) => p.pos.join() !== c[i].pos.join() || p.ori.join() !== c[i].ori.join())
    expect(mexidas.length).toBe(9) // o centro fica no lugar, mas gira
  })

  it('o movimento com apóstrofo desfaz o normal', () => {
    for (const m of ['R', 'L', 'U', 'D', 'F', 'B'] as const) {
      expect(estaResolvido(aplicarVarios(cuboResolvido(), [m, `${m}'`]))).toBe(true)
    }
  })

  it('aplicar o embaralhamento e depois o inverso resolve', () => {
    const embaralhar = ['R', 'U', "F'", 'L', 'D', "B'", 'R', 'R', "U'"] as const
    const c = aplicarVarios(cuboResolvido(), [...embaralhar])
    expect(estaResolvido(c)).toBe(false)
    expect(estaResolvido(aplicarVarios(c, inverter([...embaralhar])))).toBe(true)
  })

  it('movimentosAte converte o progresso do scroll em quantos movimentos fazer', () => {
    expect(movimentosAte(0, 12)).toBe(0)
    expect(movimentosAte(0.5, 12)).toBe(6)
    expect(movimentosAte(1, 12)).toBe(12)
    expect(movimentosAte(1.4, 12)).toBe(12)
    expect(movimentosAte(-1, 12)).toBe(0)
  })
})

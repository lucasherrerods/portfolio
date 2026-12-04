import { beforeEach, describe, expect, it } from 'vitest'
import { salvarTema, temaInicial } from './tema'

describe('temaInicial', () => {
  beforeEach(() => localStorage.clear())

  it('segue o sistema quando nada foi salvo', () => {
    expect(temaInicial(true)).toBe('escuro')
    expect(temaInicial(false)).toBe('claro')
  })

  it('usa o tema salvo antes do sistema', () => {
    salvarTema('claro')
    expect(temaInicial(true)).toBe('claro')
  })

  it('ignora valor desconhecido', () => {
    localStorage.setItem('tema', 'rosa')
    expect(temaInicial(false)).toBe('claro')
  })
})

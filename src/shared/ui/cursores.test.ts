import { describe, expect, it } from 'vitest'
import { cursorDe, cursores } from './cursores'

describe('cursorDe', () => {
  it('volta ao começo depois do último', () => {
    expect(cursorDe(cursores.length)).toBe(cursores[0])
  })

  it('aceita índice negativo', () => {
    expect(cursorDe(-1)).toBe(cursores[cursores.length - 1])
  })
})

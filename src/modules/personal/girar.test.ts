import { describe, expect, it } from 'vitest'
import { girar } from './girar'

describe('girar', () => {
  it('avança e volta dentro do total', () => {
    expect(girar(0, 1, 3)).toBe(1)
    expect(girar(1, -1, 3)).toBe(0)
  })

  it('dá a volta nas pontas', () => {
    expect(girar(2, 1, 3)).toBe(0)
    expect(girar(0, -1, 3)).toBe(2)
  })
})

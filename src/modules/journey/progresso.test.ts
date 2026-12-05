import { describe, expect, it } from 'vitest'
import { progressoDoCurso } from './progresso'

describe('progressoDoCurso', () => {
  it('vai de 0 a 1 entre o início e o fim', () => {
    expect(progressoDoCurso(2024, 2028, new Date(2024, 0, 1))).toBe(0)
    expect(progressoDoCurso(2024, 2028, new Date(2026, 0, 1))).toBeCloseTo(0.5, 2)
    expect(progressoDoCurso(2024, 2028, new Date(2028, 0, 1))).toBe(1)
  })

  it('não passa dos limites', () => {
    expect(progressoDoCurso(2024, 2028, new Date(2020, 0, 1))).toBe(0)
    expect(progressoDoCurso(2024, 2028, new Date(2031, 0, 1))).toBe(1)
  })
})

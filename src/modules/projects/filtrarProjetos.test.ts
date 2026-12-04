import { describe, expect, it } from 'vitest'
import { filtrarProjetos } from './filtrarProjetos'
import type { Projeto } from './tipos'

const projeto = (slug: string, ano: number, grupos: Projeto['grupos']): Projeto => ({
  slug, nome: slug, chamada: '', categoria: '', resumo: '', stack: [], papel: '', ano, grupos,
})

describe('filtrarProjetos', () => {
  const lista = [
    projeto('a', 2024, ['estudos']),
    projeto('b', 2026, ['destaques', 'estudos']),
    projeto('c', 2026, ['estudos']),
    projeto('d', 2025, ['full-stack']),
  ]

  it('mantém só os projetos do grupo', () => {
    expect(filtrarProjetos(lista, 'full-stack').map((p) => p.slug)).toEqual(['d'])
  })

  it('ordena do mais recente, sem mudar a ordem dentro do mesmo ano', () => {
    expect(filtrarProjetos(lista, 'estudos').map((p) => p.slug)).toEqual(['b', 'c', 'a'])
  })
})

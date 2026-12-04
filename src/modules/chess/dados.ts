import type { Lance } from './partida'

// A "Partida da Ópera": Paul Morphy contra o Duque de Brunswick e o Conde Isouard, Paris, 1858.
export const partida = {
  titulo: 'A Partida da Ópera',
  jogadores: 'Morphy × Duque de Brunswick e Conde Isouard',
  local: 'Paris, 1858',
}

const lista: [string, string][] = [
  ['e2e4', 'e4'], ['e7e5', 'e5'],
  ['g1f3', 'Cf3'], ['d7d6', 'd6'],
  ['d2d4', 'd4'], ['c8g4', 'Bg4'],
  ['d4e5', 'dxe5'], ['g4f3', 'Bxf3'],
  ['d1f3', 'Dxf3'], ['d6e5', 'dxe5'],
  ['f1c4', 'Bc4'], ['g8f6', 'Cf6'],
  ['f3b3', 'Db3'], ['d8e7', 'De7'],
  ['b1c3', 'Cc3'], ['c7c6', 'c6'],
  ['c1g5', 'Bg5'], ['b7b5', 'b5'],
  ['c3b5', 'Cxb5'], ['c6b5', 'cxb5'],
  ['c4b5', 'Bxb5+'], ['b8d7', 'Cbd7'],
  ['e1c1', 'O-O-O'], ['a8d8', 'Td8'],
  ['d1d7', 'Txd7'], ['d8d7', 'Txd7'],
  ['h1d1', 'Td1'], ['e7e6', 'De6'],
  ['b5d7', 'Bxd7+'], ['f6d7', 'Cxd7'],
  ['b3b8', 'Db8+'], ['d7b8', 'Cxb8'],
  ['d1d8', 'Td8#'],
]

export const lances: Lance[] = lista.map(([lance, san]) => ({ de: lance.slice(0, 2), para: lance.slice(2), san }))

// Abertura do site: o mate em 3 que fecha a "Partida do Século", Donald Byrne × Bobby Fischer, Nova York, 1956.
// Começa depois de 39.Rc1, visto do lado das pretas, e termina em 41...Tc2#.
export const mateDaAbertura = {
  titulo: 'A Partida do Século',
  jogadores: 'Byrne × Fischer',
  local: 'Nova York, 1956',
  perspectiva: 'pretas' as const,
  inicio: ['Kc1', 'Qb8', 'Ne5', 'Pg2', 'Ph4', 'kg7', 'ra2', 'bb4', 'bb3', 'ng3', 'pb5', 'pc6', 'pf7', 'pg6', 'ph5'],
  primeiroLance: 39,
  pretasComecam: true,
  lances: [
    { de: 'g3', para: 'e2', san: 'Ce2+' },
    { de: 'c1', para: 'b1', san: 'Rb1' },
    { de: 'e2', para: 'c3', san: 'Cc3+' },
    { de: 'b1', para: 'c1', san: 'Rc1' },
    { de: 'a2', para: 'c2', san: 'Tc2#' },
  ] satisfies Lance[],
}

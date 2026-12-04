// Os "colegas" que selecionam cada bloco antes dele aparecer: as etapas do meu processo.
export const cursores = [
  { nome: 'entender', cor: 'var(--color-cursor-1)' },
  { nome: 'testar', cor: 'var(--color-cursor-2)' },
  { nome: 'construir', cor: 'var(--color-cursor-3)' },
  { nome: 'entregar', cor: 'var(--color-cursor-4)' },
]

export function cursorDe(indice: number) {
  return cursores[((indice % cursores.length) + cursores.length) % cursores.length]
}

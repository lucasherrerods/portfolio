// Os "colegas" que selecionam cada bloco antes dele aparecer: as etapas do meu processo.
// Todos na cor do texto: claro no tema escuro, escuro no claro.
const cor = 'var(--color-texto)'

export const cursores = [
  { nome: 'entender', cor },
  { nome: 'testar', cor },
  { nome: 'construir', cor },
  { nome: 'entregar', cor },
]

export function cursorDe(indice: number) {
  return cursores[((indice % cursores.length) + cursores.length) % cursores.length]
}

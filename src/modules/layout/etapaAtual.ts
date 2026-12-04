export type Etapa = { id: string; nome: string }

// A etapa atual é a última da ordem que já entrou na tela. Antes da primeira, nenhuma.
export function etapaAtual(etapas: Etapa[], vistas: Set<string>): { indice: number; etapa: Etapa | null; concluido: boolean } {
  let indice = -1
  etapas.forEach((e, i) => {
    if (vistas.has(e.id)) indice = i
  })
  return { indice, etapa: etapas[indice] ?? null, concluido: indice === etapas.length - 1 }
}

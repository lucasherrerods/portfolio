import type { Grupo, Projeto } from './tipos'

// Mais recentes primeiro; no mesmo ano, mantém a ordem curada dos dados.
export function filtrarProjetos(lista: Projeto[], grupo: Grupo): Projeto[] {
  return lista
    .map((projeto, indice) => ({ projeto, indice }))
    .filter(({ projeto }) => projeto.grupos.includes(grupo))
    .sort((a, b) => b.projeto.ano - a.projeto.ano || a.indice - b.indice)
    .map(({ projeto }) => projeto)
}

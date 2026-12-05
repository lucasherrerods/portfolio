export type Grupo = 'destaques' | 'estudos'

// Textos (chamada, categoria, papel, resumo, detalhes, destaques) em locales/ (projetos.itens.<slug>).
export type Projeto = {
  slug: string
  nome: string
  grupos: Grupo[]
  stack: string[]
  ano: number
  repositorio?: string
  site?: string
  imagem?: string
}

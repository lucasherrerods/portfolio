export type Grupo = 'destaques' | 'estudos'

export type Projeto = {
  slug: string
  nome: string
  categoria: string
  chamada: string
  resumo: string
  // Parágrafos e pontos que aparecem ao abrir "Como funciona".
  detalhes: string[]
  destaques: string[]
  grupos: Grupo[]
  stack: string[]
  papel: string
  ano: number
  repositorio?: string
  site?: string
  imagem?: string
}

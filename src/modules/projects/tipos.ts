export type Grupo = 'destaques' | 'estudos'

export type Projeto = {
  slug: string
  nome: string
  categoria: string
  chamada: string
  resumo: string
  grupos: Grupo[]
  stack: string[]
  papel: string
  ano: number
  repositorio?: string
  site?: string
  imagem?: string
}

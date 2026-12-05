export type Cargo = { titulo: string; periodo: string; texto: string }

// Textos dos cargos em locales/ (trajetoria.empresas.<id>).
export const trajetoria: { id: string; lugar: string }[] = [
  { id: 'controlxrm', lugar: 'ControlXRM Software' },
  { id: 'rpe', lugar: 'RPE · Retail Payment Ecosystem' },
  { id: 'roldao', lugar: 'Roldão Atacadista' },
]

// Nome e tipo em locales/ (trajetoria.cursos.<id>).
export type Curso = {
  id: string
  lugar: string
  inicio: number
  fim: number
  cursando: boolean
  logo: string
}

export const formacao: Curso[] = [
  { id: 'fam', lugar: 'Centro Universitário FAM', inicio: 2024, fim: 2028, cursando: true, logo: '/fam.jpg' },
  { id: 'senai', lugar: 'Senai São Paulo', inicio: 2021, fim: 2022, cursando: false, logo: '/senai.jpg' },
]

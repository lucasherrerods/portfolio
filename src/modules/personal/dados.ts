import { Crown, Gamepad2, Music } from 'lucide-react'

// Nome e parágrafos de cada aba em locales/ (pessoal.abas.<id>).
export type Aba = {
  id: 'xadrez' | 'musica' | 'jogos'
  icone: typeof Crown
}

export const abas: Aba[] = [
  { id: 'xadrez', icone: Crown },
  { id: 'musica', icone: Music },
  { id: 'jogos', icone: Gamepad2 },
]

// Nome e estado em locales/ (pessoal.musica.instrumentos.<id>).
export const instrumentos = [
  { id: 'flauta', ativo: true },
  { id: 'guitarra', ativo: false },
]

export const jogos = [
  { nome: 'Rainbow Six Siege', capa: '/jogos/rainbow-six-siege.jpg' },
  { nome: 'Rocket League', capa: '/jogos/rocket-league.jpg' },
  { nome: 'FIFA', capa: '/jogos/fifa-22.jpg' },
  { nome: 'GTA V', capa: '/jogos/gta-v.jpg' },
  { nome: 'Call of Duty: Warzone', capa: '/jogos/cod-warzone.jpg' },
]

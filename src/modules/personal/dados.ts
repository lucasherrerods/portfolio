import { Crown, Gamepad2, Music } from 'lucide-react'

export type Aba = {
  id: 'xadrez' | 'musica' | 'jogos'
  nome: string
  icone: typeof Crown
  paragrafos: string[]
}

export const abas: Aba[] = [
  {
    id: 'xadrez',
    nome: 'Xadrez',
    icone: Crown,
    paragrafos: [
      'O xadrez é um dos meus hobbies favoritos fora do trabalho. Jogo partidas rápidas e resolvo táticas para treinar o cálculo.',
      'É o mesmo tipo de raciocínio que uso para depurar um problema difícil: ver as opções, prever as respostas e escolher a melhor linha.',
    ],
  },
  {
    id: 'musica',
    nome: 'Música',
    icone: Music,
    paragrafos: [
      'A música está sempre por perto. Toco flauta transversal e agora estou começando na guitarra, aprendendo do zero e me divertindo no processo.',
    ],
  },
  {
    id: 'jogos',
    nome: 'Jogos',
    icone: Gamepad2,
    paragrafos: [
      'Sempre gostei de videogame e ainda me considero gamer, mesmo que hoje sobre pouco tempo para jogar.',
    ],
  },
]

export const instrumentos = [
  { nome: 'Flauta transversal', estado: 'Toco', ativo: true },
  { nome: 'Guitarra', estado: 'Iniciante', ativo: false },
]

export const jogos = [
  { nome: 'Rainbow Six Siege', capa: '/jogos/rainbow-six-siege.jpg' },
  { nome: 'Rocket League', capa: '/jogos/rocket-league.jpg' },
  { nome: 'FIFA 22', capa: '/jogos/fifa-22.jpg' },
]

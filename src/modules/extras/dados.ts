// TODO: revisar com fatos reais sobre você; estes são deduzidos dos seus projetos.
export type Pasta = { nome: string; titulo: string; texto: string; xadrez?: boolean }

export const pastas: Pasta[] = [
  { nome: 'xadrez', titulo: 'Xadrez, meu hobby favorito', texto: 'Enquanto você lê, o tabuleiro revive a Partida da Ópera, de Paul Morphy: mate em 17 lances.', xadrez: true },
  { nome: 'guitarra', titulo: 'Rock no volume máximo', texto: 'O Riff Rush nasceu daí: um jogo de guitarra para jogar com os amigos.' },
  { nome: 'financas', titulo: 'Planilha nunca mais', texto: 'Fiz o hds-finance porque fechar o mês na mão dava preguiça.' },
  { nome: 'ciencia_da_computacao', titulo: 'Na faculdade', texto: 'Estudando Ciência da Computação e levando a teoria para os projetos.' },
  { nome: 'sao_paulo', titulo: 'Base em SP', texto: 'Moro em São Paulo, no fuso de Brasília.' },
  { nome: 'open_source', titulo: 'Tudo no GitHub', texto: 'Quase todos os meus projetos são públicos, do primeiro cronômetro ao último deploy.' },
]

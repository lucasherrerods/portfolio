export const habilidades: { grupo: string; itens: string[] }[] = [
  { grupo: 'Front-end', itens: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Motion', 'HTML e CSS'] },
  { grupo: 'Back-end', itens: ['C# e .NET', 'ASP.NET Core', 'Node.js', 'Java e Spring', 'Rust'] },
  { grupo: 'Dados', itens: ['PostgreSQL', 'MySQL', 'MongoDB', 'EF Core'] },
  { grupo: 'Práticas', itens: ['TDD', 'Arquitetura hexagonal', 'Git e commits semânticos', 'APIs REST'] },
]

export const modoDeTrabalho = [
  { numero: '01', titulo: 'Entender', texto: 'Começo pelo problema e por quem usa, antes de escolher tecnologia.' },
  { numero: '02', titulo: 'Testar primeiro', texto: 'A regra vira teste antes de virar código, para não voltar quebrada.' },
  { numero: '03', titulo: 'Construir', texto: 'Domínio no centro, detalhes nas bordas, sem duplicar código.' },
  { numero: '04', titulo: 'Entregar', texto: 'Deploy contínuo e README que explica o porquê, não só o como.' },
]

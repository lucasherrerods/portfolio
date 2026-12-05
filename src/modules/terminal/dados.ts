// O primeiro nome de cada seção é o que aparece no "ls".
export const secoes = [
  { id: 'projetos', nomes: ['projetos', 'projects'] },
  { id: 'sobre', nomes: ['sobre', 'about'] },
  { id: 'trajetoria', nomes: ['trajetoria', 'trajetória', 'experiencia'] },
  { id: 'pessoal', nomes: ['fora-do-codigo', 'xadrez', 'hobbies'] },
  { id: 'contato', nomes: ['contato', 'contact'] },
]

export const textos = {
  boasVindas: 'Digite "ajuda" para ver os comandos. Esc fecha.',
  ajuda: [
    'ls               lista as seções',
    'cd <seção>       vai até a seção',
    'whoami           quem sou eu',
    'stack            o que uso no dia a dia',
    'github           abre meu GitHub',
    'linkedin         abre meu LinkedIn',
    'tema             alterna claro/escuro',
    'clear            limpa a tela',
    'exit             fecha o terminal',
  ],
  whoami: [
    'lucas: dev full stack na ControlXRM Software, em São Paulo.',
    'Antes: suporte, sistemas e pagamentos. Hoje: C#, .NET e React.',
  ],
  stack: [
    'trabalho  C# · ASP.NET MVC · SQL Server · Dapper · Redis · AWS',
    'front     React · TypeScript · Tailwind CSS',
    'projetos  .NET · EF Core · PostgreSQL · Rust · Tauri',
  ],
  sudo: 'Permissão concedida. Levando você ao contato…',
  semPermissao: 'lucas não está no arquivo sudoers. Este incidente será reportado. ♟',
}

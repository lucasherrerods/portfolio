export type Cargo = { titulo: string; periodo: string; texto: string }

export const trajetoria: { lugar: string; cargos: Cargo[] }[] = [
  { lugar: 'ControlXRM', cargos: [
    { periodo: 'abr. 2026 – atual', titulo: 'Desenvolvedor full stack', texto: 'C#, ASP.NET MVC/Razor e JavaScript em novas funcionalidades, relatórios e dashboards. Consultas e stored procedures em SQL Server, integrações REST e processamento de XML de notas fiscais.' },
  ] },
  { lugar: 'RPE · Retail Payment Ecosystem', cargos: [
    { periodo: 'fev. 2025 – abr. 2026', titulo: 'Estagiário de TI', texto: 'Suporte técnico em APIs, transações financeiras e integrações. Depuração de requisições HTTP, consultas SQL e documentação técnica para dar autonomia à equipe.' },
  ] },
  { lugar: 'Roldão Atacadista', cargos: [
    { periodo: 'jun. 2024 – jan. 2025', titulo: 'Auxiliar de Sistemas', texto: 'Diagnóstico de erros em SQL Server, cenários QAS para testes, acesso a PDVs via SSH e VNC e apuração de vendas entre SAP, Zanthus, Sitef e Qlik.' },
    { periodo: 'abr. 2023 – mai. 2024', titulo: 'Aprendiz de Sistemas', texto: 'Requisições, pedidos e lançamentos de NF-e no SAP, planilhas de controle e lançamento de pagamentos.' },
  ] },
]

export const formacao = [
  { nome: 'Bacharelado em Ciência da Computação', lugar: 'Centro Universitário FAM · cursando', ano: '2024 – 2028', logo: '/fam.jpg' },
  { nome: 'Técnico em Eletroeletrônica', lugar: 'Senai São Paulo', ano: '2021 – 2022', logo: '/senai.jpg' },
]

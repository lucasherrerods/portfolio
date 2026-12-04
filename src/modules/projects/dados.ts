import type { Grupo, Projeto } from './tipos'

const gh = (repo: string) => `https://github.com/lucasherrerods/${repo}`

export const grupos: { id: Grupo; nome: string; titulo: string; descricao: string }[] = [
  { id: 'destaques', nome: 'Destaques', titulo: 'Produtos no ar', descricao: 'Projetos completos, publicados e usados por gente de verdade.' },
  { id: 'estudos', nome: 'Estudos', titulo: 'Base e prática', descricao: 'Onde aprendi a linguagem, o framework ou o padrão da vez.' },
]

export const projetos: Projeto[] = [
  {
    slug: 'riffrush',
    chamada: 'Pega a guitarra. Chama a galera.',
    nome: 'Riff Rush',
    categoria: 'Jogo · desktop + web',
    resumo: 'Jogo de ritmo para até 4 pessoas, na mesma rede ou online, em que o celular vira o controle. O motor da partida é um crate Rust: roda em WASM no app e a API rejulga cada replay com as mesmas regras, o que barra trapaça.',
    grupos: ['destaques'],
    stack: ['Tauri', 'React', 'TypeScript', 'Rust', 'Cloudflare Workers', 'PostgreSQL'],
    papel: 'Autor',
    ano: 2026,
    repositorio: gh('riffrush'),
    site: 'https://playriffrush.vercel.app',
    imagem: '/projetos/riffrush.png',
  },
  {
    slug: 'freedom',
    chamada: 'Vários apps. Um login. Tudo de graça.',
    nome: 'Freedom',
    categoria: 'Plataforma · SaaS gratuitos',
    resumo: 'Hub com login Google único que reúne vários apps gratuitos: divisão de contas da casa, leitor de PDF com IA, hábitos e outros. Um backend .NET só atende todos os apps, cada um com sua rota, para o projeto continuar custando quase nada.',
    grupos: ['destaques'],
    stack: ['.NET', 'React', 'TypeScript', 'Firebase'],
    papel: 'Autor',
    ano: 2026,
    site: 'https://controlefinanceiro-a280c-hub.web.app',
    imagem: '/projetos/freedom.webp',
  },
  {
    slug: 'hds-finance',
    chamada: 'Extrato vira fechamento do mês.',
    nome: 'hds-finance',
    categoria: 'Finanças pessoais',
    resumo: 'Lê o extrato que o Banco Inter exporta e monta o fechamento do mês: entradas e saídas, saldo, gastos por categoria e investimentos, num painel e em PDF. Na demonstração nada é guardado. Feito com arquitetura hexagonal e TDD.',
    grupos: ['destaques'],
    stack: ['.NET', 'EF Core', 'PostgreSQL', 'React', 'TypeScript', 'Tailwind CSS'],
    papel: 'Autor',
    ano: 2026,
    repositorio: gh('hds-finance'),
    site: 'https://hds-finance.vercel.app',
    imagem: '/projetos/hds-finance.png',
  },
  {
    slug: 'hds-co',
    chamada: 'Uma loja inteira no front.',
    nome: 'Hds.co',
    categoria: 'E-commerce · front-end',
    resumo: 'Loja virtual fictícia com categorias, favoritos, carrinho e checagem de estoque, consumindo a DummyJSON. Estado global por contexto e favoritos salvos no navegador.',
    grupos: ['estudos'],
    stack: ['React', 'Tailwind CSS', 'Vite'],
    papel: 'Autor',
    ano: 2025,
    repositorio: gh('hds.co'),
    site: 'https://hds-co.vercel.app',
    imagem: '/projetos/hds-co.webp',
  },
]

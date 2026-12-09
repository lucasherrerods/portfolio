import type { Grupo, Projeto } from './tipos'

const gh = (repo: string) => `https://github.com/lucasherrerods/${repo}`

// Nome, título e descrição de cada grupo em locales/ (projetos.grupos.<id>).
export const grupos: { id: Grupo }[] = [{ id: 'destaques' }, { id: 'estudos' }]

export const projetos: Projeto[] = [
  {
    slug: 'riffrush',
    nome: 'Riff Rush',
    grupos: ['destaques'],
    stack: ['Tauri', 'React', 'TypeScript', 'Rust', 'Cloudflare Workers', 'PostgreSQL'],
    ano: 2026,
    repositorio: gh('riffrush'),
    site: 'https://playriffrush.vercel.app',
    imagem: '/projetos/riffrush.png',
  },
  {
    slug: 'freedom',
    nome: 'Freedom',
    grupos: ['destaques'],
    stack: ['.NET', 'React', 'TypeScript', 'Firebase'],
    ano: 2026,
    site: 'https://controlefinanceiro-a280c-hub.web.app',
    imagem: '/projetos/freedom.webp',
  },
  {
    slug: 'hds-finance',
    nome: 'hds-finance',
    grupos: ['destaques'],
    stack: ['.NET', 'EF Core', 'PostgreSQL', 'React', 'TypeScript', 'Tailwind CSS', 'Google OAuth'],
    ano: 2026,
    repositorio: gh('hds-finance'),
    site: 'https://hds-finance.vercel.app',
    imagem: '/projetos/hds-finance.webp',
  },
  {
    slug: 'hds-co',
    nome: 'Hds.co',
    grupos: ['estudos'],
    stack: ['React', 'Tailwind CSS', 'Vite'],
    ano: 2025,
    repositorio: gh('hds.co'),
    site: 'https://hds-co.vercel.app',
    imagem: '/projetos/hds-co.webp',
  },
]

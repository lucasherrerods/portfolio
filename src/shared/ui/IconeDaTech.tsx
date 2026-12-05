import { Box, Cloud, Database, Timer, Workflow, type LucideIcon } from 'lucide-react'
import {
  siClaude, siCloudflareworkers, siCss, siDotnet, siFirebase, siGit, siGithub, siHtml5, siJavascript, siMongodb, siMysql,
  siNodedotjs, siOpenjdk, siPostgresql, siPostman, siReact, siRedis, siChessdotcom, siRust, siSpring, siTailwindcss, siTauri,
  siTypescript, siVercel, siVite,
} from 'simple-icons'

const icones: Record<string, { path: string }> = {
  React: siReact, TypeScript: siTypescript, JavaScript: siJavascript, 'Tailwind CSS': siTailwindcss,
  'C#': siDotnet, '.NET': siDotnet, 'C# e .NET': siDotnet, 'ASP.NET Core': siDotnet, 'ASP.NET MVC': siDotnet, Redis: siRedis, 'Chess.com': siChessdotcom, 'EF Core': siDotnet,
  'Node.js': siNodedotjs, Java: siOpenjdk, Spring: siSpring, PostgreSQL: siPostgresql, MySQL: siMysql,
  MongoDB: siMongodb, Rust: siRust, Tauri: siTauri, 'Cloudflare Workers': siCloudflareworkers, Vite: siVite,
  HTML: siHtml5, CSS: siCss, Git: siGit, GitHub: siGithub, Postman: siPostman, Vercel: siVercel, Claude: siClaude, Firebase: siFirebase,
  // O simple-icons retirou a marca do LinkedIn; o caminho é o do ícone oficial.
  LinkedIn: { path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z' },
}

// Marcas sem ícone no simple-icons ganham um ícone genérico que ainda diz o que são.
const genericos: Record<string, LucideIcon> = { 'SQL Server': Database, Dapper: Database, AWS: Cloud, 'CI/CD': Workflow, Hangfire: Timer }

// Ícone da tecnologia pelo nome; sem ícone conhecido, uma caixa genérica.
export function IconeDaTech({ nome, className = 'size-4' }: { nome: string; className?: string }) {
  const icone = icones[nome]
  if (!icone) {
    const Generico = genericos[nome] ?? Box
    return <Generico aria-hidden className={className} />
  }
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={`fill-current ${className}`}>
      <path d={icone.path} />
    </svg>
  )
}

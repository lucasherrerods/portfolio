import { Box } from 'lucide-react'
import {
  siClaude, siCloudflareworkers, siCss, siDotnet, siFirebase, siGit, siGithub, siHtml5, siJavascript, siMongodb, siMysql,
  siNodedotjs, siOpenjdk, siPostgresql, siPostman, siReact, siRust, siSpring, siTailwindcss, siTauri,
  siTypescript, siVercel, siVite,
} from 'simple-icons'

const icones: Record<string, { path: string }> = {
  React: siReact, TypeScript: siTypescript, JavaScript: siJavascript, 'Tailwind CSS': siTailwindcss,
  'C#': siDotnet, '.NET': siDotnet, 'C# e .NET': siDotnet, 'ASP.NET Core': siDotnet, 'EF Core': siDotnet,
  'Node.js': siNodedotjs, Java: siOpenjdk, Spring: siSpring, PostgreSQL: siPostgresql, MySQL: siMysql,
  MongoDB: siMongodb, Rust: siRust, Tauri: siTauri, 'Cloudflare Workers': siCloudflareworkers, Vite: siVite,
  HTML: siHtml5, CSS: siCss, Git: siGit, GitHub: siGithub, Postman: siPostman, Vercel: siVercel, Claude: siClaude, Firebase: siFirebase,
}

// Ícone da tecnologia pelo nome; sem ícone conhecido, uma caixa genérica.
export function IconeDaTech({ nome, className = 'size-4' }: { nome: string; className?: string }) {
  const icone = icones[nome]
  if (!icone) return <Box aria-hidden className={className} />
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={`fill-current ${className}`}>
      <path d={icone.path} />
    </svg>
  )
}

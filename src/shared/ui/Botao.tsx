import type { AnchorHTMLAttributes, ReactNode } from 'react'

type Variante = 'principal' | 'contorno' | 'claro' | 'claro-contorno'

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variante?: Variante
  icone?: ReactNode
}

// "claro" são as versões para cima da faixa de destaque.
const estilos: Record<Variante, string> = {
  principal: 'bg-primaria text-primaria-texto hover:opacity-90',
  contorno: 'border border-borda text-texto hover:border-texto-suave',
  claro: 'bg-faixa-suave text-faixa-escura hover:opacity-90',
  'claro-contorno': 'border border-faixa-suave/60 text-faixa-texto hover:border-faixa-suave',
}

// Padding y:x = 1:2 (regra 28).
export function Botao({ variante = 'principal', icone, className = '', children, ...props }: Props) {
  return (
    <a
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-base font-medium transition ${estilos[variante]} ${className}`}
      {...props}
    >
      {children}
      {icone && <span className="opacity-70 [&>svg]:size-4" aria-hidden>{icone}</span>}
    </a>
  )
}

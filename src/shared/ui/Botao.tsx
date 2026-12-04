import type { AnchorHTMLAttributes, ReactNode } from 'react'

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variante?: 'principal' | 'secundario'
  icone?: ReactNode
}

const estilos = {
  principal: 'bg-primaria text-primaria-texto hover:opacity-90',
  secundario: 'border border-borda bg-superficie text-texto hover:border-texto-suave',
}

// Padding y:x = 1:2 (regra 22).
export function Botao({ variante = 'principal', icone, className = '', children, ...props }: Props) {
  return (
    <a
      className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-base font-medium transition ${estilos[variante]} ${className}`}
      {...props}
    >
      {children}
      {icone && <span className="opacity-70 [&>svg]:size-4" aria-hidden>{icone}</span>}
    </a>
  )
}

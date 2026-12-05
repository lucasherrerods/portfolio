import { motion } from 'motion/react'
import type { CSSProperties } from 'react'
import type { Cor, Tipo } from './partida'

// O ︎ pede a versão em texto: sem ele, o ♟ vira emoji em alguns sistemas.
export const simbolos: Record<Tipo, string> = {
  k: '♚︎', q: '♛︎', r: '♜︎', b: '♝︎', n: '♞︎', p: '♟︎',
}

export function estiloDaPeca(cor: Cor): CSSProperties {
  const branca = cor === 'brancas'
  return {
    fontFamily: '"Segoe UI Symbol", "Noto Sans Symbols 2", "DejaVu Sans", serif',
    color: branca ? 'var(--color-peca-branca)' : 'var(--color-peca-preta)',
    // Contorno por fora do preenchimento: a branca ganha borda escura e a preta, clara, para não sumir nas casas escuras.
    WebkitTextStroke: branca ? '2px var(--color-peca-preta)' : '1.5px var(--color-casa-clara)',
    paintOrder: 'stroke fill',
  }
}

type PropsDasCasas = {
  destaques?: Record<string, string>
  invertido?: boolean
  // Quando definido, as casas se desfazem em onda a partir deste ponto (x, y do tabuleiro).
  desfazerDe?: { x: number; y: number }
}

export const ATRASO_DA_ONDA = 0.022

// Distância "de rei" entre duas casas: quantos passos de rei separam uma da outra.
export const distancia = (a: { x: number; y: number }, b: { x: number; y: number }) =>
  Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y))

// As 64 casas. `destaques` pinta casas específicas com outra cor.
export function Casas({ destaques = {}, invertido = false, desfazerDe }: PropsDasCasas) {
  return (
    <div aria-hidden className="grid size-full grid-cols-8 grid-rows-8">
      {Array.from({ length: 64 }, (_, i) => {
        const x = i % 8
        const y = Math.floor(i / 8)
        const casa = invertido ? 'abcdefgh'[7 - x] + (y + 1) : 'abcdefgh'[x] + (8 - y)
        const clara = (x + y) % 2 === 0
        return (
          <motion.div
            key={casa}
            className="transition-colors duration-300"
            style={{ backgroundColor: destaques[casa] ?? (clara ? 'var(--color-casa-clara)' : 'var(--color-casa-escura)') }}
            animate={desfazerDe ? { scale: 0, opacity: 0 } : { scale: 1, opacity: 1 }}
            transition={
              desfazerDe
                ? { duration: 0.28, ease: [0.6, 0, 0.8, 0.4], delay: distancia({ x, y }, desfazerDe) * ATRASO_DA_ONDA }
                : { duration: 0 }
            }
          />
        )
      })}
    </div>
  )
}

export const corDoLance = 'color-mix(in oklab, var(--color-casa-lance) 70%, var(--color-casa-escura))'

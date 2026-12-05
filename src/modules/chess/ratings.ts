// Resume a resposta de https://api.chess.com/pub/player/<usuario>/stats para o card do Sobre.

type Modo = { nome: string; atual: number; melhor: number }
export type Ratings = { modos: Modo[]; partidas: number; taticas: number | null }

const MODOS = [
  ['chess_rapid', 'Rápida'],
  ['chess_blitz', 'Blitz'],
  ['chess_bullet', 'Bullet'],
] as const

// Abaixo disso o rating ainda é provisório e não diz muita coisa.
const MINIMO_DE_PARTIDAS = 10

type Bruto = {
  last?: { rating?: number }
  best?: { rating?: number }
  record?: { win?: number; loss?: number; draw?: number }
}

export function resumirRatings(stats: unknown): Ratings {
  const dados = (stats ?? {}) as Record<string, Bruto & { highest?: { rating?: number } }>
  let partidas = 0
  const modos: (Modo & { jogadas: number })[] = []

  for (const [chave, nome] of MODOS) {
    const m = dados[chave]
    if (!m?.last?.rating) continue
    const jogadas = (m.record?.win ?? 0) + (m.record?.loss ?? 0) + (m.record?.draw ?? 0)
    partidas += jogadas
    if (jogadas >= MINIMO_DE_PARTIDAS) modos.push({ nome, atual: m.last.rating, melhor: m.best?.rating ?? m.last.rating, jogadas })
  }

  return {
    modos: modos.sort((a, b) => b.jogadas - a.jogadas).map(({ nome, atual, melhor }) => ({ nome, atual, melhor })),
    partidas,
    taticas: dados.tactics?.highest?.rating ?? null,
  }
}

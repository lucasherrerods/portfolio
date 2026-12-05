export const idiomas = ['pt', 'en'] as const
export type Idioma = (typeof idiomas)[number]

// O primeiro idioma preferido do navegador que o site tem; sem nenhum, português.
export function idiomaInicial(preferidos: readonly string[]): Idioma {
  for (const p of preferidos) {
    const base = p.toLowerCase().split('-')[0]
    const achado = idiomas.find((i) => i === base)
    if (achado) return achado
  }
  return 'pt'
}

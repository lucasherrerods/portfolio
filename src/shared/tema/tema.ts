export type Tema = 'claro' | 'escuro'

const CHAVE = 'tema'

export function temaSalvo(): Tema | null {
  try {
    const valor = localStorage.getItem(CHAVE)
    return valor === 'claro' || valor === 'escuro' ? valor : null
  } catch {
    return null
  }
}

export function temaInicial(sistemaEscuro: boolean): Tema {
  return temaSalvo() ?? (sistemaEscuro ? 'escuro' : 'claro')
}

export function aplicarTema(tema: Tema) {
  document.documentElement.dataset.tema = tema
}

export function salvarTema(tema: Tema) {
  aplicarTema(tema)
  try {
    localStorage.setItem(CHAVE, tema)
  } catch {
    // Sem armazenamento, o tema vale só nesta visita.
  }
}

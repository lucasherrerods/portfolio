import { describe, expect, it } from 'vitest'
import { idiomaInicial } from './idioma'

describe('idiomaInicial', () => {
  it('usa o primeiro idioma do navegador que o site tem', () => {
    expect(idiomaInicial(['en-US', 'pt-BR'])).toBe('en')
    expect(idiomaInicial(['pt-PT'])).toBe('pt')
    expect(idiomaInicial(['fr-FR', 'en'])).toBe('en')
  })

  it('sem nenhum conhecido, fica em português', () => {
    expect(idiomaInicial(['fr-FR', 'de'])).toBe('pt')
    expect(idiomaInicial([])).toBe('pt')
  })
})

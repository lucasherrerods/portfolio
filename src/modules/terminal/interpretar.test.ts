import { describe, expect, it } from 'vitest'
import { interpretar } from './interpretar'

describe('interpretar', () => {
  it('ignora maiúsculas e espaços', () => {
    expect(interpretar('  CD Projetos ')).toEqual({ tipo: 'ir', alvo: 'projetos' })
  })

  it('cd aceita a seção com ou sem # e barra', () => {
    expect(interpretar('cd #contato')).toEqual({ tipo: 'ir', alvo: 'contato' })
    expect(interpretar('cd ./sobre/')).toEqual({ tipo: 'ir', alvo: 'sobre' })
  })

  it('cd para seção que não existe vira erro', () => {
    expect(interpretar('cd marte').tipo).toBe('erro')
  })

  it('atalhos de seção funcionam sem cd', () => {
    expect(interpretar('xadrez')).toEqual({ tipo: 'ir', alvo: 'pessoal' })
  })

  it('tema, limpar e fechar', () => {
    expect(interpretar('tema')).toEqual({ tipo: 'tema' })
    expect(interpretar('clear')).toEqual({ tipo: 'limpar' })
    expect(interpretar('exit')).toEqual({ tipo: 'fechar' })
  })

  it('links externos', () => {
    expect(interpretar('github')).toEqual({ tipo: 'abrir', destino: 'github' })
  })

  it('sudo contratar leva ao contato', () => {
    expect(interpretar('sudo contratar')).toMatchObject({ tipo: 'ir', alvo: 'contato' })
  })

  it('comando vazio não faz nada', () => {
    expect(interpretar('   ')).toEqual({ tipo: 'nada' })
  })

  it('comando desconhecido sugere ajuda', () => {
    const r = interpretar('rm -rf /')
    expect(r.tipo).toBe('erro')
  })

  it('ajuda e ls respondem com texto', () => {
    expect(interpretar('help').tipo).toBe('texto')
    expect(interpretar('ls').tipo).toBe('texto')
  })
})

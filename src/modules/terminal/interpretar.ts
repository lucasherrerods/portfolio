import { secoes, textos } from './dados'

export type Resultado =
  | { tipo: 'nada' }
  | { tipo: 'ir'; alvo: string; texto?: string }
  | { tipo: 'abrir'; destino: 'github' | 'linkedin' | 'curriculo' }
  | { tipo: 'tema' }
  | { tipo: 'limpar' }
  | { tipo: 'fechar' }
  | { tipo: 'texto'; linhas: string[] }
  | { tipo: 'erro'; linhas: string[] }

const limparSecao = (s: string) => s.replace(/^[#./]+|\/+$/g, '')

function secao(nome: string): string | undefined {
  return secoes.find((s) => s.nomes.includes(nome))?.id
}

export function interpretar(entrada: string): Resultado {
  const texto = entrada.trim().toLowerCase().replace(/\s+/g, ' ')
  if (!texto) return { tipo: 'nada' }
  const [comando, ...resto] = texto.split(' ')
  const argumento = resto.join(' ')

  switch (comando) {
    case 'help': case 'ajuda': case '?':
      return { tipo: 'texto', linhas: textos.ajuda }
    case 'ls':
      return { tipo: 'texto', linhas: secoes.map((s) => `${s.nomes[0]}/`) }
    case 'whoami':
      return { tipo: 'texto', linhas: textos.whoami }
    case 'stack':
      return { tipo: 'texto', linhas: textos.stack }
    case 'tema': case 'theme':
      return { tipo: 'tema' }
    case 'clear': case 'limpar':
      return { tipo: 'limpar' }
    case 'exit': case 'sair':
      return { tipo: 'fechar' }
    case 'github': case 'linkedin': case 'curriculo':
      return { tipo: 'abrir', destino: comando }
    case 'sudo':
      return argumento === 'contratar' || argumento === 'hire'
        ? { tipo: 'ir', alvo: 'contato', texto: textos.sudo }
        : { tipo: 'erro', linhas: [textos.semPermissao] }
    case 'cd': {
      const alvo = secao(limparSecao(argumento))
      return alvo ? { tipo: 'ir', alvo } : { tipo: 'erro', linhas: [`cd: ${argumento || '?'}: pasta não encontrada. Tente "ls".`] }
    }
  }

  const alvo = secao(limparSecao(texto))
  if (alvo) return { tipo: 'ir', alvo }
  return { tipo: 'erro', linhas: [`${comando}: comando não encontrado. Digite "ajuda".`] }
}

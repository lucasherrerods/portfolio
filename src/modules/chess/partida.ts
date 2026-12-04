export type Cor = 'brancas' | 'pretas'
export type Tipo = 'k' | 'q' | 'r' | 'b' | 'n' | 'p'
export type Peca = { id: string; tipo: Tipo; cor: Cor; casa: string }
export type Lance = { de: string; para: string; san: string }

const ordem: Tipo[] = ['r', 'n', 'b', 'q', 'k', 'b', 'n', 'r']
const colunas = 'abcdefgh'

export function posicaoInicial(): Peca[] {
  const pecas: Peca[] = []
  for (const [cor, base, peoes] of [['brancas', '1', '2'], ['pretas', '8', '7']] as const) {
    ordem.forEach((tipo, i) => pecas.push({ id: `${cor}-${tipo}-${i}`, tipo, cor, casa: colunas[i] + base }))
    for (const c of colunas) pecas.push({ id: `${cor}-p-${c}`, tipo: 'p', cor, casa: c + peoes })
  }
  return pecas
}

// Move a peça e tira a que estava no destino. O rei andando duas casas é roque: a torre vai junto.
export function aplicarLance(pecas: Peca[], { de, para }: Lance): Peca[] {
  const movida = pecas.find((p) => p.casa === de)
  if (!movida) throw new Error(`Nenhuma peça em ${de}`)
  let resultado = pecas.filter((p) => p.casa !== para).map((p) => (p === movida ? { ...p, casa: para } : p))

  const salto = colunas.indexOf(para[0]) - colunas.indexOf(de[0])
  if (movida.tipo === 'k' && Math.abs(salto) === 2) {
    const linha = de[1]
    const [torreDe, torrePara] = salto > 0 ? ['h' + linha, 'f' + linha] : ['a' + linha, 'd' + linha]
    resultado = resultado.map((p) => (p.casa === torreDe ? { ...p, casa: torrePara } : p))
  }
  return resultado
}

export function posicaoApos(lances: Lance[], quantos: number): Peca[] {
  return lances.slice(0, quantos).reduce(aplicarLance, posicaoInicial())
}

// Com o tabuleiro invertido (visto pelas pretas), h1 fica no canto de cima à esquerda.
export function casaParaXY(casa: string, invertido = false): { x: number; y: number } {
  const x = colunas.indexOf(casa[0])
  const y = 8 - Number(casa[1])
  return invertido ? { x: 7 - x, y: 7 - y } : { x, y }
}

export function ehSaltoDeCavalo(de: string, para: string): boolean {
  const a = casaParaXY(de)
  const b = casaParaXY(para)
  return Math.abs(a.x - b.x) * Math.abs(a.y - b.y) === 2
}

// Casas que uma peça atravessa em linha reta (sem contar a de saída e a de chegada).
export function casasNoCaminho(de: string, para: string): string[] {
  const a = casaParaXY(de)
  const b = casaParaXY(para)
  const dx = Math.sign(b.x - a.x)
  const dy = Math.sign(b.y - a.y)
  const passos = Math.max(Math.abs(b.x - a.x), Math.abs(b.y - a.y))
  const reta = a.x === b.x || a.y === b.y || Math.abs(b.x - a.x) === Math.abs(b.y - a.y)
  if (!reta) throw new Error(`${de}-${para} não é reta nem diagonal`)
  return Array.from({ length: passos - 1 }, (_, i) => colunas[a.x + dx * (i + 1)] + (8 - (a.y + dy * (i + 1))))
}

// Monta uma posição a partir de "Kf1", "pb5"... (maiúscula = brancas, minúscula = pretas).
export function montarPosicao(lista: string[]): Peca[] {
  return lista.map((item) => {
    const letra = item[0]
    const cor: Cor = letra === letra.toUpperCase() ? 'brancas' : 'pretas'
    return { id: `${cor}-${item}`, tipo: letra.toLowerCase() as Tipo, cor, casa: item.slice(1) }
  })
}

// Confere o desenho do lance: cada peça anda como deve e não atravessa ninguém.
// Não confere xeque nem peões; é para validar roteiros escritos à mão.
export function lanceValido(pecas: Peca[], { de, para }: Lance): boolean {
  const peca = pecas.find((p) => p.casa === de)
  const alvo = pecas.find((p) => p.casa === para)
  if (!peca || alvo?.cor === peca.cor) return false
  const a = casaParaXY(de)
  const b = casaParaXY(para)
  const dx = Math.abs(a.x - b.x)
  const dy = Math.abs(a.y - b.y)
  const livre = () => casasNoCaminho(de, para).every((c) => !pecas.some((p) => p.casa === c))
  switch (peca.tipo) {
    case 'n': return dx * dy === 2
    case 'k': return Math.max(dx, dy) === 1
    case 'b': return dx === dy && livre()
    case 'r': return (dx === 0 || dy === 0) && livre()
    case 'q': return (dx === dy || dx === 0 || dy === 0) && livre()
    default: return true
  }
}

// Cubo mágico 3x3 em coordenadas matemáticas (y para cima). Cada peça guarda a posição e a
// orientação como matriz 3x3 de inteiros; um giro roda as peças da camada em 90°.

export type Vetor = [number, number, number]
// Matriz em linhas: [a11, a12, a13, a21, ..., a33].
export type Matriz = number[]
export type Peca = { id: number; pos: Vetor; ori: Matriz; inicio: Vetor }
export type Face = 'R' | 'L' | 'U' | 'D' | 'F' | 'B'
export type Movimento = Face | `${Face}'`

// Eixo (0 = x, 1 = y, 2 = z), camada e sentido do giro horário visto de fora da face.
export const faces: Record<Face, { eixo: 0 | 1 | 2; camada: 1 | -1 }> = {
  R: { eixo: 0, camada: 1 },
  L: { eixo: 0, camada: -1 },
  U: { eixo: 1, camada: 1 },
  D: { eixo: 1, camada: -1 },
  F: { eixo: 2, camada: 1 },
  B: { eixo: 2, camada: -1 },
}

const IDENTIDADE: Matriz = [1, 0, 0, 0, 1, 0, 0, 0, 1]

// Rotação de `quartos` × 90° em torno do eixo, pela regra da mão direita.
export function rotacao(eixo: 0 | 1 | 2, quartos: number): Matriz {
  const q = ((quartos % 4) + 4) % 4
  const c = [1, 0, -1, 0][q]
  const s = [0, 1, 0, -1][q]
  if (eixo === 0) return [1, 0, 0, 0, c, -s, 0, s, c]
  if (eixo === 1) return [c, 0, s, 0, 1, 0, -s, 0, c]
  return [c, -s, 0, s, c, 0, 0, 0, 1]
}

function multiplicar(a: Matriz, b: Matriz): Matriz {
  const r: Matriz = []
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 3; j++) r.push(a[i * 3] * b[j] + a[i * 3 + 1] * b[3 + j] + a[i * 3 + 2] * b[6 + j])
  return r
}

function transformar(m: Matriz, v: Vetor): Vetor {
  return [0, 1, 2].map((i) => m[i * 3] * v[0] + m[i * 3 + 1] * v[1] + m[i * 3 + 2] * v[2]) as Vetor
}

export function cuboResolvido(): Peca[] {
  const pecas: Peca[] = []
  for (let x = -1; x <= 1; x++)
    for (let y = -1; y <= 1; y++)
      for (let z = -1; z <= 1; z++) {
        if (x === 0 && y === 0 && z === 0) continue
        pecas.push({ id: pecas.length, pos: [x, y, z], ori: IDENTIDADE, inicio: [x, y, z] })
      }
  return pecas
}

// Face e quantos quartos de volta (regra da mão direita) o movimento gira.
export function detalhar(m: Movimento) {
  const face = m[0] as Face
  const { eixo, camada } = faces[face]
  // Horário visto de fora da face = −90° no eixo positivo (camada +1) ou +90° (camada −1).
  const horario = camada === 1 ? -1 : 1
  return { face, eixo, camada, quartos: m.endsWith("'") ? -horario : horario }
}

export function aplicar(pecas: Peca[], m: Movimento): Peca[] {
  const { eixo, camada, quartos } = detalhar(m)
  const r = rotacao(eixo, quartos)
  return pecas.map((p) => (p.pos[eixo] === camada ? { ...p, pos: transformar(r, p.pos), ori: multiplicar(r, p.ori) } : p))
}

export function aplicarVarios(pecas: Peca[], lista: Movimento[]): Peca[] {
  return lista.reduce(aplicar, pecas)
}

export function inverso(m: Movimento): Movimento {
  return (m.endsWith("'") ? m[0] : `${m}'`) as Movimento
}

export function inverter(lista: Movimento[]): Movimento[] {
  return [...lista].reverse().map(inverso)
}

export function estaResolvido(pecas: Peca[]): boolean {
  return pecas.every((p) => p.pos.join() === p.inicio.join() && p.ori.join() === IDENTIDADE.join())
}

// Progresso da página (0 a 1) em número de movimentos já feitos.
export function movimentosAte(progresso: number, total: number) {
  return Math.round(Math.min(1, Math.max(0, progresso)) * total)
}

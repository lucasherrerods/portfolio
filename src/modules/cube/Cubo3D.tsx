import { motion } from 'motion/react'
import type { Matriz, Movimento, Peca, Vetor } from './cubo'
import { detalhar } from './cubo'

// Cor de cada face pelo vetor normal, nas coordenadas do cubo (y para cima).
const adesivos: { normal: Vetor; cor: string; css: string }[] = [
  { normal: [0, 1, 0], cor: 'var(--color-cubo-u)', css: 'rotateX(90deg)' },
  { normal: [0, -1, 0], cor: 'var(--color-cubo-d)', css: 'rotateX(-90deg)' },
  { normal: [1, 0, 0], cor: 'var(--color-cubo-r)', css: 'rotateY(90deg)' },
  { normal: [-1, 0, 0], cor: 'var(--color-cubo-l)', css: 'rotateY(-90deg)' },
  { normal: [0, 0, 1], cor: 'var(--color-cubo-f)', css: 'rotateY(0deg)' },
  { normal: [0, 0, -1], cor: 'var(--color-cubo-b)', css: 'rotateY(180deg)' },
]

// Matriz do cubo (y para cima) para o CSS (y para baixo): espelha o eixo y dos dois lados.
function matrizCss(m: Matriz) {
  const f = [1, -1, 1]
  const c = (i: number, j: number) => m[i * 3 + j] * f[i] * f[j]
  return `matrix3d(${c(0, 0)},${c(1, 0)},${c(2, 0)},0,${c(0, 1)},${c(1, 1)},${c(2, 1)},0,${c(0, 2)},${c(1, 2)},${c(2, 2)},0,0,0,0,1)`
}

// O mesmo giro no CSS: com o y espelhado, os giros em x e z trocam de sentido.
function giroCss(eixo: 0 | 1 | 2, graus: number) {
  if (eixo === 0) return `rotateX(${-graus}deg)`
  if (eixo === 1) return `rotateY(${graus}deg)`
  return `rotateZ(${-graus}deg)`
}

type Props = { pecas: Peca[]; giro: Movimento | null; angulo: number; lado: number; borda?: number; girando?: boolean }

// Desenha o cubo em CSS 3D; a camada do giro em andamento roda `angulo` graus.
export function Cubo3D({ pecas, giro, angulo, lado, borda = 2, girando = false }: Props) {
  const camada = giro ? detalhar(giro) : null
  return (
    <div style={{ perspective: lado * 30 }}>
      <motion.div
        className="relative"
        style={{ width: lado * 3, height: lado * 3, transformStyle: 'preserve-3d' }}
        initial={{ rotateX: -28, rotateY: -38, y: 0 }}
        // Girando no ar, como na mão de quem monta: volta inteira em y, balanço em x e uma leve flutuação.
        animate={girando ? { rotateX: [-28, -12, -38, -28], rotateY: [-38, 322], y: [0, -2, 0] } : undefined}
        transition={{
          rotateY: { duration: 5, repeat: Infinity, ease: 'linear' },
          rotateX: { duration: 3.5, repeat: Infinity, ease: 'easeInOut' },
          y: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
        }}
      >
        {pecas.map((p) => {
          const base = `translate3d(${p.pos[0] * lado}px, ${-p.pos[1] * lado}px, ${p.pos[2] * lado}px) ${matrizCss(p.ori)}`
          const gira = camada && p.pos[camada.eixo] === camada.camada
          return (
            <div
              key={p.id}
              className="absolute"
              style={{ left: lado, top: lado, width: lado, height: lado, transformStyle: 'preserve-3d', transform: gira ? `${giroCss(camada.eixo, angulo)} ${base}` : base }}
            >
              {adesivos.map((f) => (
                <span
                  key={f.css}
                  className="absolute inset-0 border-cubo-miolo"
                  style={{
                    borderWidth: borda,
                    borderRadius: lado / 6,
                    background: f.normal.some((n, i) => n !== 0 && p.inicio[i] === n) ? f.cor : 'var(--color-cubo-miolo)',
                    transform: `${f.css} translateZ(${lado / 2}px)`,
                    backfaceVisibility: 'hidden',
                  }}
                />
              ))}
            </div>
          )
        })}
      </motion.div>
    </div>
  )
}

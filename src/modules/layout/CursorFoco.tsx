import { motion, useReducedMotion, useSpring } from 'motion/react'
import { useEffect, useState } from 'react'

const TAMANHO = 28
const FOLGA = 6
const ALVOS = 'a, button, [data-foco]'
const mola = { stiffness: 500, damping: 40, mass: 0.6 }

// Colchetes de foco que seguem o mouse e abraçam o link ou botão embaixo dele.
// Só em mouse de verdade; o cursor do sistema continua visível.
export function CursorFoco() {
  const reduzir = useReducedMotion()
  const [ativo, setAtivo] = useState(false)
  const x = useSpring(0, mola)
  const y = useSpring(0, mola)
  const largura = useSpring(TAMANHO, mola)
  const altura = useSpring(TAMANHO, mola)

  useEffect(() => {
    if (reduzir || !window.matchMedia('(pointer: fine)').matches) return

    function mover(e: PointerEvent) {
      setAtivo(true)
      const alvo = (e.target as Element | null)?.closest(ALVOS)
      if (alvo) {
        const r = alvo.getBoundingClientRect()
        x.set(r.left - FOLGA)
        y.set(r.top - FOLGA)
        largura.set(r.width + FOLGA * 2)
        altura.set(r.height + FOLGA * 2)
      } else {
        x.set(e.clientX - TAMANHO / 2)
        y.set(e.clientY - TAMANHO / 2)
        largura.set(TAMANHO)
        altura.set(TAMANHO)
      }
    }
    const sair = () => setAtivo(false)

    window.addEventListener('pointermove', mover)
    document.documentElement.addEventListener('pointerleave', sair)
    return () => {
      window.removeEventListener('pointermove', mover)
      document.documentElement.removeEventListener('pointerleave', sair)
    }
  }, [reduzir, x, y, largura, altura])

  if (reduzir) return null

  const canto = 'absolute size-2.5 border-[var(--color-peca-branca)]'
  return (
    <motion.div
      aria-hidden
      // "difference" inverte a cor do fundo: o colchete aparece na faixa roxa e no fundo escuro.
      className="pointer-events-none fixed left-0 top-0 z-[70] mix-blend-difference transition-opacity"
      style={{ x, y, width: largura, height: altura, opacity: ativo ? 1 : 0 }}
    >
      <span className={`${canto} left-0 top-0 border-l-2 border-t-2`} />
      <span className={`${canto} right-0 top-0 border-r-2 border-t-2`} />
      <span className={`${canto} bottom-0 left-0 border-b-2 border-l-2`} />
      <span className={`${canto} bottom-0 right-0 border-b-2 border-r-2`} />
    </motion.div>
  )
}

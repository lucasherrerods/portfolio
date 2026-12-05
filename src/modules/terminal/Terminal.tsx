import { X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { perfil, useTema } from '../../shared'
import { textos } from './dados'
import { interpretar } from './interpretar'

const EVENTO = 'abrir-terminal'

export function abrirTerminal() {
  window.dispatchEvent(new Event(EVENTO))
}

type Linha = { id: number; texto: string; tom: 'comando' | 'saida' | 'erro' }

export function Terminal() {
  const { alternar } = useTema()
  const [aberto, setAberto] = useState(false)
  const [linhas, setLinhas] = useState<Linha[]>([])
  const [entrada, setEntrada] = useState('')
  const [historico, setHistorico] = useState<string[]>([])
  const [posicao, setPosicao] = useState(-1)
  const campo = useRef<HTMLInputElement>(null)
  const tela = useRef<HTMLDivElement>(null)
  const proximoId = useRef(0)

  useEffect(() => {
    const abrir = () => setAberto(true)
    function teclas(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setAberto((a) => !a)
      }
    }
    window.addEventListener(EVENTO, abrir)
    window.addEventListener('keydown', teclas)
    return () => {
      window.removeEventListener(EVENTO, abrir)
      window.removeEventListener('keydown', teclas)
    }
  }, [])

  useEffect(() => {
    if (aberto) campo.current?.focus()
  }, [aberto])

  useEffect(() => {
    tela.current?.scrollTo({ top: tela.current.scrollHeight })
  }, [linhas])

  function escrever(novas: string[], tom: Linha['tom']) {
    setLinhas((atual) => [...atual, ...novas.map((texto) => ({ id: proximoId.current++, texto, tom }))])
  }

  function irPara(id: string) {
    setAberto(false)
    setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 150)
  }

  function executar(texto: string) {
    escrever([`$ ${texto}`], 'comando')
    if (texto.trim()) setHistorico((h) => [texto, ...h])
    setPosicao(-1)
    const r = interpretar(texto)
    switch (r.tipo) {
      case 'texto': return escrever(r.linhas, 'saida')
      case 'erro': return escrever(r.linhas, 'erro')
      case 'limpar': return setLinhas([])
      case 'fechar': return setAberto(false)
      case 'tema':
        alternar()
        return escrever(['tema alternado.'], 'saida')
      case 'ir':
        if (r.texto) escrever([r.texto], 'saida')
        return irPara(r.alvo)
      case 'abrir': {
        const url = perfil[r.destino]
        if (!url) return escrever([`${r.destino}: ainda não publicado.`], 'erro')
        window.open(url, '_blank', 'noreferrer')
        return escrever([`abrindo ${r.destino}…`], 'saida')
      }
    }
  }

  function teclar(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') {
      executar(entrada)
      setEntrada('')
    } else if (e.key === 'Escape') {
      setAberto(false)
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault()
      const nova = Math.max(-1, Math.min(historico.length - 1, posicao + (e.key === 'ArrowUp' ? 1 : -1)))
      setPosicao(nova)
      setEntrada(nova === -1 ? '' : historico[nova])
    }
  }

  return (
    <AnimatePresence>
      {aberto && (
        <motion.div
          className="fixed inset-0 z-[60] grid place-items-start bg-fundo/70 px-4 pt-[15vh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setAberto(false)}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Terminal"
            className="mx-auto w-full max-w-2xl overflow-hidden rounded-2xl border border-faixa-borda bg-faixa-escura font-mono text-sm text-faixa-texto"
            initial={{ y: 16, scale: 0.98 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: 16, scale: 0.98 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-faixa-borda px-4 py-2">
              <span className="flex items-center gap-2">
                <span aria-hidden className="size-3 rounded-full bg-cursor-4" />
                <span aria-hidden className="size-3 rounded-full bg-cursor-3" />
                <span aria-hidden className="size-3 rounded-full bg-cursor-2" />
                <span className="ml-2 text-faixa-apagado">lucas@portfolio: ~</span>
              </span>
              <button onClick={() => setAberto(false)} aria-label="Fechar terminal" className="grid size-8 place-items-center rounded-full text-faixa-apagado hover:text-faixa-texto">
                <X className="size-4" />
              </button>
            </div>
            <div ref={tela} className="max-h-[50vh] space-y-1 overflow-y-auto p-4" aria-live="polite">
              <p className="text-faixa-apagado">{textos.boasVindas}</p>
              {linhas.map((l) => (
                <p
                  key={l.id}
                  className={`whitespace-pre-wrap ${l.tom === 'erro' ? 'text-cursor-4' : l.tom === 'comando' ? 'text-faixa-suave' : 'text-faixa-texto'}`}
                >
                  {l.texto}
                </p>
              ))}
              <label className="flex items-center gap-2">
                <span aria-hidden className="text-faixa-disponivel">$</span>
                <span className="sr-only">Comando</span>
                <input
                  ref={campo}
                  value={entrada}
                  onChange={(e) => setEntrada(e.target.value)}
                  onKeyDown={teclar}
                  autoComplete="off"
                  spellCheck={false}
                  className="flex-1 bg-transparent text-faixa-texto caret-faixa-disponivel outline-none"
                />
              </label>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

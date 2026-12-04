import { Folder, FolderOpen } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { Secao, Selecionar, perfil } from '../../shared'
import { Tabuleiro } from '../chess'
import { pastas } from './dados'

export function ForaDoCodigo() {
  const [aberta, setAberta] = useState<string | null>('xadrez')
  const pasta = pastas.find((p) => p.nome === aberta)

  return (
    <Secao id="fora" titulo={['Fora do', 'código']} descricao="Clica numa pasta para me conhecer um pouco melhor.">
      <div className="grid gap-12 lg:grid-cols-12">
        <ul className="grid content-start grid-cols-2 gap-4 sm:grid-cols-3 lg:col-span-5">
          {pastas.map((p) => {
            const ativa = p.nome === aberta
            const Icone = ativa ? FolderOpen : Folder
            return (
              <li key={p.nome}>
                <button
                  onClick={() => setAberta(p.nome)}
                  aria-pressed={ativa}
                  className={`flex w-full flex-col items-center gap-2 rounded-2xl border p-4 text-sm transition ${
                    ativa ? 'border-primaria bg-primaria-suave' : 'border-transparent hover:border-borda'
                  }`}
                >
                  <Icone className="size-12 text-primaria" aria-hidden strokeWidth={1.5} />
                  <span className="break-all font-mono">{p.nome}</span>
                </button>
              </li>
            )
          })}
        </ul>
        <Selecionar indice={2} atraso={0.2} className="lg:col-span-7">
        <div className="overflow-hidden rounded-2xl border border-borda bg-superficie">
          <div className="flex items-center gap-2 bg-faixa px-4 py-3 font-mono text-sm text-faixa-texto">
            <span className="size-3 rounded-full bg-faixa-borda" />
            <span className="size-3 rounded-full bg-faixa-borda" />
            <span className="size-3 rounded-full bg-faixa-borda" />
            <span className="ml-2">~/{perfil.iniciais}/{aberta ?? ''}</span>
          </div>
          <div aria-live="polite" className="grid min-h-64 place-items-center p-8 text-center">
            <AnimatePresence mode="wait">
              <motion.div key={aberta ?? 'vazio'} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                <h3 className="font-display text-2xl font-bold">{pasta?.titulo ?? 'Escolhe uma pasta'}</h3>
                <p className="mx-auto mt-2 max-w-[44ch] text-texto-suave">
                  {pasta?.texto ?? `${pastas.length} pastas sobre quem eu sou quando não estou programando.`}
                </p>
                {pasta?.xadrez && <div className="mt-8"><Tabuleiro /></div>}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        </Selecionar>
      </div>
    </Secao>
  )
}

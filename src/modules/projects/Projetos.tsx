import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { Secao } from '../../shared'
import { CartaoDeProjeto } from './CartaoDeProjeto'
import { grupos, projetos } from './dados'
import { filtrarProjetos } from './filtrarProjetos'
import type { Grupo } from './tipos'

export function Projetos() {
  const [grupo, setGrupo] = useState<Grupo>('destaques')
  const lista = filtrarProjetos(projetos, grupo)

  return (
    <Secao id="projetos" rotulo="Projetos" titulo="Coisas que eu construí" descricao="Do jogo multijogador ao painel financeiro, separados pelo que cada um mostra.">
      <div role="tablist" aria-label="Grupos de projetos" className="mb-8 inline-flex gap-1 rounded-full border border-borda bg-superficie p-1">
        {grupos.map((g) => (
          <button
            key={g.id}
            role="tab"
            aria-selected={grupo === g.id}
            onClick={() => setGrupo(g.id)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              grupo === g.id ? 'bg-primaria text-primaria-texto' : 'text-texto-suave hover:text-texto'
            }`}
          >
            {g.nome}
          </button>
        ))}
      </div>
      <motion.ul layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {lista.map((p) => (
            <motion.li key={p.slug} layout initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
              <CartaoDeProjeto projeto={p} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </Secao>
  )
}

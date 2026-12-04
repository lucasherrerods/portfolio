import { ArrowDown, Check } from 'lucide-react'
import { motion } from 'motion/react'
import { Botao, Container, Pilula, TituloDuplo, perfil } from '../../shared'

const chips = ['React + TypeScript', '.NET / C#', 'Arquitetura limpa', 'TDD']
const checklist = ['testes', 'build', 'deploy']

const flutuar = (atraso: number) => ({
  animate: { y: [0, -8, 0] },
  transition: { duration: 4, repeat: Infinity, ease: 'easeInOut' as const, delay: atraso },
})

export function Hero() {
  return (
    <section className="overflow-hidden bg-faixa pb-24 pt-32 text-faixa-texto">
      <Container className="grid items-center gap-16 lg:grid-cols-12">
        <motion.div className="lg:col-span-7" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
          <Pilula tom="faixa">{perfil.cargo} · React + .NET · {perfil.local}</Pilula>
          <TituloDuplo como="h1" inicio={`Oi, eu sou o`} destaque={`${perfil.nome}.`} tom="faixa" quebra className="mt-6 text-6xl sm:text-7xl" />
          <p className="mt-4 font-display text-2xl font-semibold">{perfil.chamada}</p>
          <p className="mt-6 flex max-w-[60ch] flex-wrap items-baseline gap-x-3 gap-y-2 text-lg text-faixa-apagado">
            <span className="inline-flex items-center gap-2 rounded-full border border-faixa-borda px-3 py-1 text-xs font-semibold uppercase tracking-wider text-faixa-texto">
              <span className="size-2 rounded-full bg-faixa-disponivel" /> Agora
            </span>
            {perfil.agora}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Botao variante="claro" href="#projetos" icone={<ArrowDown />}>Ver meus projetos</Botao>
            <Botao variante="claro-contorno" href="#contato">Falar comigo</Botao>
          </div>
          <ul className="mt-8 flex flex-wrap gap-2">
            {chips.map((c) => (
              <li key={c}><Pilula tom="faixa">{c}</Pilula></li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          aria-hidden
          className="relative mx-auto aspect-square w-full max-w-md lg:col-span-5"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <div className="absolute inset-[8%] rounded-full bg-faixa-superficie" />
          <div className="absolute inset-[22%] overflow-hidden rounded-full border-4 border-faixa-borda">
            <img src={perfil.foto} alt="" className="size-full object-cover" />
          </div>

          <motion.div {...flutuar(0)} className="absolute right-0 top-[6%] rounded-2xl rounded-bl-sm bg-faixa-texto px-4 py-3 text-sm font-medium text-faixa-escura">
            oi! esse sou eu 👋
          </motion.div>

          <motion.div {...flutuar(1)} className="absolute bottom-[10%] left-0 rounded-2xl border border-faixa-borda bg-faixa-escura p-4 font-mono text-sm">
            <p className="text-faixa-apagado">$ npm run deploy</p>
            <p className="mt-1 text-faixa-disponivel">✓ pronto em 1.2s</p>
          </motion.div>

          <motion.div {...flutuar(2)} className="absolute bottom-[26%] right-0 rotate-3 rounded-xl bg-primaria-suave p-4 text-sm text-texto">
            <p className="font-semibold">todo.md</p>
            <ul className="mt-2 space-y-1">
              {checklist.map((c) => (
                <li key={c} className="flex items-center gap-2"><Check className="size-4 text-disponivel" /> {c}</li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  )
}

import { ArrowDown, Mail } from 'lucide-react'
import { motion } from 'motion/react'
import { Botao, Etiqueta, perfil } from '../../shared'

const destaques = ['React + TypeScript', '.NET / C#', 'Arquitetura limpa', 'TDD']

export function Hero() {
  return (
    <section className="relative grid gap-12 pb-24 pt-40 lg:grid-cols-12 lg:items-center">
      <div aria-hidden className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-96 w-[48rem] -translate-x-1/2 rounded-full bg-brilho blur-3xl" />
      <motion.div className="lg:col-span-7" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <p className="text-sm font-medium uppercase tracking-wider text-texto-suave">
          {perfil.cargo} · {perfil.local}
        </p>
        <h1 className="mt-4 font-display text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
          Oi, eu sou o {perfil.nome}.<br />
          <span className="text-primaria">Construo produtos de ponta a ponta.</span>
        </h1>
        <p className="mt-6 max-w-[60ch] text-lg text-texto-suave">{perfil.resumo}</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Botao href="#projetos" icone={<ArrowDown />}>Ver projetos</Botao>
          <Botao href="#contato" variante="secundario" icone={<Mail />}>Falar comigo</Botao>
        </div>
      </motion.div>

      <motion.aside
        className="lg:col-span-5"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15 }}
        aria-label="Resumo"
      >
        {/* Cartão no formato de editor: a "personalidade" de dev, como o frame do Figma na referência. */}
        <div className="rounded-3xl border border-borda bg-superficie p-2 font-mono text-sm">
          <div className="flex items-center gap-2 px-4 py-3 text-texto-suave">
            <span className="size-3 rounded-full bg-borda" />
            <span className="size-3 rounded-full bg-borda" />
            <span className="size-3 rounded-full bg-borda" />
            <span className="ml-2">lucas.ts</span>
          </div>
          <pre className="overflow-x-auto rounded-2xl bg-fundo p-6 leading-7">
            <code>
              <span className="text-primaria">const</span> lucas = {'{'}
              {'\n'}  stack: [<span className="text-disponivel">'react'</span>, <span className="text-disponivel">'ts'</span>, <span className="text-disponivel">'.net'</span>],
              {'\n'}  foco: <span className="text-disponivel">'produto + código limpo'</span>,
              {'\n'}  testes: <span className="text-primaria">true</span>,
              {'\n'}  disponivel: <span className="text-primaria">{String(perfil.disponivel)}</span>,
              {'\n'}{'}'}
            </code>
          </pre>
        </div>
        <ul className="mt-6 flex flex-wrap gap-2">
          {destaques.map((d) => (
            <li key={d}><Etiqueta>{d}</Etiqueta></li>
          ))}
        </ul>
      </motion.aside>
    </section>
  )
}

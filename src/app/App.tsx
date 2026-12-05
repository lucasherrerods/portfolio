import { Sobre } from '../modules/about'
import { Contato } from '../modules/contact'
import { Hero } from '../modules/hero'
import { ForaDoCodigo } from '../modules/personal'
import { Abertura } from '../modules/intro'
import { Trajetoria } from '../modules/journey'
import { BarraDeBuild, Cabecalho, Rodape } from '../modules/layout'
import { Projetos } from '../modules/projects'
import { Terminal } from '../modules/terminal'

export function App() {
  return (
    <>
      <Abertura />
      <Cabecalho />
      <main>
        <Hero />
        <Projetos />
        <Sobre />
        <Trajetoria />
        <ForaDoCodigo />
        <Contato />
      </main>
      <Rodape />
      <BarraDeBuild />
      <Terminal />
    </>
  )
}
